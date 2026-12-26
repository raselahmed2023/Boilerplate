// POST creates an account and logs in. DELETE removes the account with everything in it.
import { deleteUser, endCookie, publicUser, register } from "../server/accounts.js";
import { answer, readBody, route } from "../server/http.js";

export const POST = route(async (request) => {
  const { user, headers } = await register(request, await readBody(request));
  return answer(publicUser(user), { status: 201, headers });
});

export const DELETE = route(async (request) => {
  await deleteUser(request, await readBody(request));
  return answer(null, { headers: endCookie });
});
