// An expected problem that the client should hear about. Yoga hides every other error.
import { GraphQLError } from "graphql";

// The code is for programs, and the message is for people.
export const problem = (code, message) => new GraphQLError(message, { extensions: { code } });
