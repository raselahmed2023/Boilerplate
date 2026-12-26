import { buildSchema, graphql, GraphQLError, specifiedRules } from "graphql";

const schema = buildSchema(`
  type Author { name: String!, books: [Book!]! }
  type Book { title: String!, author: Author! }
  type Query { books: [Book!]! }
`);

let calls = 0;
const author = { name: "Farhana Kabir", books: () => { calls += 1; return books; } };
const books = Array.from({ length: 10 }, (_, i) => ({ title: `Book ${i + 1}`, author }));

// How deep is this part of the query? (A complete rule must also follow named fragments.)
const depthOf = ({ selectionSet }) =>
  selectionSet ? 1 + Math.max(0, ...selectionSet.selections.map(depthOf)) : 0;

// A rule for GraphQL's validation, like the one that finds misspelled fields
const maxDepth = (limit) => (context) => ({
  OperationDefinition(operation) {
    const depth = depthOf(operation);
    if (depth > limit) context.reportError(new GraphQLError(`${depth} levels deep. The limit is ${limit}.`));
  },
});

async function run(source, rules) {
  calls = 0;
  const { data, errors } = await graphql({ schema, source, rootValue: { books }, rules });
  console.log(errors ? `refused: ${errors[0].message}` : `answered: ${JSON.stringify(data).length} characters`, `| lists loaded: ${calls}`);
}

const nested = (levels) => (levels === 0 ? "title" : `title author { books { ${nested(levels - 1)} } }`);
const limited = [...specifiedRules, maxDepth(6)];

for (const levels of [0, 1, 2, 3]) {
  const source = `{ books { ${nested(levels)} } }`;
  console.log(`\n${source}`);
  await run(source);
  await run(source, limited);
}
