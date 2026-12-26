// PUT adds finished lessons and quiz scores, and answers with everything that is saved.
import { publicUser, requireUser } from "../server/accounts.js";
import { answer, readBody, route } from "../server/http.js";
import { saveProgress } from "../server/progress.js";

export const PUT = route(async (request) => {
  const user = await requireUser(request);
  return answer(publicUser(await saveProgress(user, await readBody(request))));
});
