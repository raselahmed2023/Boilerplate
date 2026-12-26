// Refuses questions that ask for too much, before any resolver runs.
import { getNamedType, getNullableType, GraphQLError, isListType, Kind } from "graphql";
import { MAX_PAGE_SIZE } from "./pagination.js";

const LIST_SIZE = 10; // Our guess for a list without `first`
const SCHEMA_COST = 500; // For a question about the schema itself, as GraphiQL sends it

// How many items does this field give back, at most?
function countItems(selection, field) {
  const first = selection.arguments?.find(({ name }) => name.value === "first")?.value
    ?? field.args.find(({ name }) => name === "first")?.default?.literal;

  if (first?.kind === Kind.INT) return Math.max(1, Number(first.value));
  if (first) return MAX_PAGE_SIZE; // It is in a variable, and those aren't known yet.
  if (field.name === "edges") return 1; // The field above, such as `books`, has counted these.
  return isListType(getNullableType(field.type)) ? LIST_SIZE : 1;
}

// A rule for GraphQL's own validation. The cost is about the number of values in the answer.
export const queryLimits = ({ maxDepth, maxCost }) => function QueryLimits(context) {
  const schema = context.getSchema();
  const fragments = new Map(); // Each fragment is measured once, also if it is used a thousand times.

  function measure(selectionSet, parent) {
    const total = { depth: 0, cost: 0 };
    for (const selection of selectionSet?.selections ?? []) {
      const { depth, cost } = measureOne(selection, parent);
      total.depth = Math.max(total.depth, depth);
      total.cost += cost;
    }
    return total;
  }

  function measureOne(selection, parent) {
    if (selection.kind === Kind.FIELD) {
      const field = parent && schema.getField(parent, selection.name.value);
      if (!field) return { depth: 0, cost: 0 }; // GraphQL reports this mistake itself.
      // GraphQL limits the depth of these two. The cost limits how often one query can ask.
      if (field.name === "__schema" || field.name === "__type") return { depth: 0, cost: SCHEMA_COST };
      const inside = measure(selection.selectionSet, getNamedType(field.type));
      return { depth: 1 + inside.depth, cost: 1 + countItems(selection, field) * inside.cost };
    }
    if (selection.kind === Kind.INLINE_FRAGMENT) {
      return measure(selection.selectionSet, typeOf(selection) ?? parent);
    }

    const name = selection.name.value;
    if (!fragments.has(name)) {
      fragments.set(name, { depth: 0, cost: 0 }); // Stops a fragment that uses itself.
      const fragment = context.getFragment(name);
      if (fragment) fragments.set(name, measure(fragment.selectionSet, typeOf(fragment)));
    }
    return fragments.get(name);
  }

  const typeOf = ({ typeCondition }) => typeCondition && schema.getType(typeCondition.name.value);

  return {
    OperationDefinition(operation) {
      const { depth, cost } = measure(operation.selectionSet, schema.getRootType(operation.operation));
      const refuse = (message) => context.reportError(new GraphQLError(message, { nodes: operation, extensions: { code: "QUERY_TOO_LARGE" } }));
      if (depth > maxDepth) refuse(`This query is ${depth} levels deep. The limit is ${maxDepth}.`);
      if (cost > maxCost) refuse(`This query costs ${cost} points. The limit is ${maxCost}.`);
    },
  };
};
