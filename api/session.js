// GET says who is logged in, POST logs in and DELETE logs out.
import { endCookie, endSession, login, publicUser, requireUser } from "../server/accounts.js";
import { answer, readBody, route } from "../server/http.js";

export const GET = route(async (request) => answer(publicUser(await requireUser(request))));

export const POST = route(async (request) => {
  const { user, headers } = await login(request, await readBody(request));
  return answer(publicUser(user), { headers });
});

export const DELETE = route(async (request) => {
  await endSession(request);
  return answer(null, { headers: endCookie });
});
