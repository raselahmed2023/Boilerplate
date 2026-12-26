import { buildSchema, graphql, GraphQLError } from "graphql";

const schema = buildSchema(`
  type Person { name: String!, orders: [String!] }
  type Review { text: String!, reviewer: Person! }
  type Query { me: Person, reviews: [Review!]! }
`);

const keys = { "key-of-nusrat": "nusrat", "key-of-rafi": "rafi" };
const people = {
  nusrat: { id: "nusrat", role: "customer", name: "Nusrat Jahan" },
  tanvir: { id: "tanvir", role: "customer", name: "Tanvir Alam" },
  rafi: { id: "rafi", role: "staff", name: "Rafi Ahmed" },
};

// The check belongs to the field, because there is more than one way to it
const person = (someone) => someone && {
  name: someone.name,
  orders(args, { viewer }) {
    if (viewer?.id !== someone.id && viewer?.role !== "staff") {
      throw new GraphQLError("These orders are private.", { extensions: { code: "FORBIDDEN" } });
    }
    return [`an order of ${someone.name}`];
  },
};
const rootValue = {
  me: (args, { viewer }) => person(viewer),
  reviews: [{ text: "A wonderful end.", reviewer: person(people.tanvir) }],
};

async function ask(key, source) {
  const contextValue = { viewer: people[keys[key]] ?? null }; // New for each request
  const { data, errors = [] } = await graphql({ schema, source, rootValue, contextValue });
  console.log(`${key}: ${JSON.stringify(data)}`, ...errors.map(({ path, message }) => `\n  ${path.join(".")}: ${message}`));
}

const mine = "{ me { name orders } }";
const others = "{ reviews { text reviewer { name orders } } }";
await ask("no key", mine);
await ask("key-of-nusrat", mine);
await ask("key-of-nusrat", others);
await ask("key-of-rafi", others);
