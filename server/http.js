/* Answers with one shape: { data } or { error: { code, message } }. */
export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const answer = (data, { status = 200, headers = {} } = {}) =>
  Response.json({ data }, { status, headers: { "Cache-Control": "no-store", ...headers } });

const MAX_BODY = 64 * 1024;

export async function readBody(request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) throw new ApiError(415, "NOT_JSON", "Send JSON.");
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) throw new ApiError(413, "TOO_LARGE", "The request is too large.");
  const text = await request.text();
  if (text.length > MAX_BODY) throw new ApiError(413, "TOO_LARGE", "The request is too large.");
  try {
    const body = JSON.parse(text);
    if (body && typeof body === "object" && !Array.isArray(body)) return body;
  } catch { /* answered below */ }
  throw new ApiError(400, "BAD_JSON", "The JSON is broken.");
}

// Browsers say where a request comes from. Other websites may not change anything here.
function refuseOtherSites(request) {
  if (request.method === "GET") return;
  const site = request.headers.get("sec-fetch-site");
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if ((site && site !== "same-origin") || (origin && URL.parse(origin)?.host !== host)) {
    throw new ApiError(403, "OTHER_SITE", "Requests from other websites aren't allowed.");
  }
}

// Turns a function into a route: errors become answers, and unexpected ones go only to the log.
export const route = (handler) => async (request) => {
  try {
    refuseOtherSites(request);
    return await handler(request);
  } catch (error) {
    if (error instanceof ApiError) {
      return Response.json({ error: { code: error.code, message: error.message } }, { status: error.status, headers: { "Cache-Control": "no-store" } });
    }
    console.error(JSON.stringify({ method: request.method, path: new URL(request.url).pathname, error: error.name, code: error.code, message: String(error.message).replace(/\/\/[^@\s]*@/g, "//***@") }));
    return Response.json({ error: { code: "UNEXPECTED", message: "Something went wrong. Try again in a moment." } }, { status: 500, headers: { "Cache-Control": "no-store" } });
  }
};
