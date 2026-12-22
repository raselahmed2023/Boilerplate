// Express 4 needs this around every async handler. Express 5 does the same
// by itself, so this project's routes don't use it.
export const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);
