// Sends the files of the small web page. Everything else goes to the API.
import { readFile } from "node:fs/promises";

const FILES = {
  "/": ["index.html", "text/html"],
  "/ask.js": ["ask.js", "text/javascript"],
  "/shop.js": ["shop.js", "text/javascript"],
};

export const withWebPage = (api) => async (request, response) => {
  const file = request.method === "GET" && Object.hasOwn(FILES, request.url) && FILES[request.url];
  if (!file) return api(request, response);

  const [name, type] = file;
  const content = await readFile(new URL(`../web/${name}`, import.meta.url));
  response.writeHead(200, { "Content-Type": `${type}; charset=utf-8` }).end(content);
};
