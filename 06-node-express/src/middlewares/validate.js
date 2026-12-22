// Stops a request with wrong values before it reaches the controller.
import { invalid } from "../utils/app-error.js";

// Checks one part of the request ("body" or "query") and keeps the clean
// values in res.locals for the controller.
export const validate = (part, check) => (req, res, next) => {
  const { value, problems } = check(req[part] ?? {});
  if (problems.length > 0) throw invalid(problems);

  res.locals[part] = value;
  next();
};
