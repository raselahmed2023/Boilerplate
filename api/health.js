// Says whether the API reaches its database, for a program that watches the website.
import { database } from "../server/database.js";
import { answer, route } from "../server/http.js";

export const GET = route(async () => {
  const { users } = await database();
  await users.findOne({}, { projection: { _id: 1 } });
  return answer({ database: "ok" });
});
