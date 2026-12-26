import { GraphQLList, GraphQLObjectType, GraphQLSchema, GraphQLString, graphql } from "graphql";

const books = [
  { title: "The Ferry to Barishal", authorId: 1 },
  { title: "Letters from Sylhet", authorId: 1 },
  { title: "River Songs", authorId: 2 },
];
const authors = [{ id: 1, name: "Farhana Kabir" }, { id: 2, name: "Mitali Das" }];

// This time, the types are written in JavaScript, so that each resolver stands next to its field
const Book = new GraphQLObjectType({ name: "Book", fields: { title: { type: GraphQLString } } });

const Author = new GraphQLObjectType({
  name: "Author",
  fields: {
    name: { type: GraphQLString }, // No resolver: GraphQL takes author.name
    books: {
      type: new GraphQLList(Book),
      resolve(parent, args, context, info) {
        console.log(`  ${info.parentType}.${info.fieldName} runs for ${parent.name}`);
        return books.filter(({ authorId }) => authorId === parent.id);
      },
    },
  },
});

const Query = new GraphQLObjectType({
  name: "Query",
  fields: {
    authors: { type: new GraphQLList(Author), resolve() { console.log("  Query.authors runs"); return authors; } },
  },
});
const schema = new GraphQLSchema({ query: Query });

for (const source of ["{ authors { name } }", "{ authors { name books { title } } }"]) {
  console.log(source);
  const { data } = await graphql({ schema, source });
  console.log(" ", JSON.stringify(data), "\n");
}
