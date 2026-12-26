/*
 * Colors code. The build uses it for the lessons, and the editor in the
 * browser uses it while you type. Both get safe HTML back.
 */
const NEVER = "(?!)";
const words = (list) => `\\b(?:${list.split(" ").join("|")})\\b`;
const grammar = ({ comment = NEVER, string = NEVER, keyword = NEVER, number = "\\b\\d[\\w.]*" }, flags = "gm") =>
  new RegExp(`(?<comment>${comment})|(?<string>${string})|(?<keyword>${keyword})|(?<number>${number})`, flags);

const QUOTED = `"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'`;
const HASH_COMMENT = "(?<!\\S)#[^\\n]*";
const JS_WORDS = "as async await break case catch class const continue default delete do else export extends false finally for from function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while yield";
const TS_WORDS = `${JS_WORDS} abstract any boolean declare enum implements infer interface is keyof never number private protected public readonly satisfies string type unknown`;
const PY_WORDS = "and as assert async await break case class continue def del elif else except False finally for from global if import in is lambda match None nonlocal not or pass raise return self True try while with yield";
const SQL_WORDS = "ADD AFTER ALL ALTER ANALYZE AND AS ASC BEFORE BEGIN BETWEEN BUFFERS BY CALL CASCADE CASE CHECK COLUMN COMMIT CONFLICT CONSTRAINT COUNT CREATE CROSS DEFAULT DELETE DESC DISTINCT DO DROP EACH ELSE END EXECUTE EXISTS EXPLAIN FALSE FILTER FOR FOREIGN FROM FULL FUNCTION GRANT GROUP HAVING IF ILIKE IN INDEX INNER INSERT INTO IS JOIN KEY LANGUAGE LEFT LIKE LIMIT MATERIALIZED NOT NULL OF OFF OFFSET ON OR ORDER OVER PRIMARY PROCEDURE REFERENCES REFRESH RESET RETURN RETURNING RETURNS REVOKE RIGHT ROLE ROLLBACK ROW SELECT SET SUM TABLE TEMPORARY THEN TO TRIGGER TRUE UNION UNIQUE UPDATE USING VALUES VIEW WHEN WHERE WITH";
const scriptGrammar = (keywords) =>
  grammar({ comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/", string: `\`(?:\\\\.|[^\`\\\\])*\`|${QUOTED}`, keyword: words(keywords) });

const GRAMMARS = {
  html: grammar({ comment: "<!--[\\s\\S]*?-->", string: '"[^"]*"', keyword: "</?[\\w-]+|<!doctype|/?>", number: NEVER }, "gim"),
  css: grammar({ comment: "/\\*[\\s\\S]*?\\*/", string: QUOTED, keyword: "@[\\w-]+|[\\w-]+(?=:\\s)", number: "#[\\da-fA-F]{3,8}\\b|\\b\\d[\\w.%]*" }),
  js: scriptGrammar(JS_WORDS),
  ts: scriptGrammar(TS_WORDS),
  jsonc: grammar({ comment: "//[^\\n]*", string: QUOTED, keyword: words("true false null") }),
  json: grammar({ string: QUOTED, keyword: words("true false null") }),
  python: grammar({ comment: HASH_COMMENT, string: `[rfbRFB]{0,2}(?:"""[\\s\\S]*?"""|'''[\\s\\S]*?'''|${QUOTED})`, keyword: `@[\\w.]+|${words(PY_WORDS)}` }),
  bash: grammar({ comment: HASH_COMMENT, string: QUOTED, number: NEVER }),
  env: grammar({ comment: HASH_COMMENT, string: QUOTED, keyword: "^[A-Z][A-Z\\d_]*(?==)" }),
  rust: grammar({ comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/", string: `"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.[^'\\n]*|[^'\\\\\\n])'`, keyword: `#!?\\[[^\\]\\n]*\\]|${words("as async await const crate dyn else enum false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while")}` }),
  go: grammar({ comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/", string: "`[^`]*`|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.[^'\\n]*|[^'\\\\\\n])'", keyword: words("any bool break byte case chan const continue default defer else error fallthrough false float64 for func go if import int int64 interface iota map nil package range return rune select string struct switch true type var") }),
  graphql: grammar({ comment: "#[^\\n]*", string: `"""[\\s\\S]*?"""|${QUOTED}`, keyword: `[@$][\\w]+|${words("Boolean Float ID Int String directive enum extend false fragment implements input interface mutation null on query scalar schema subscription true type union")}` }),
  dax: grammar({ comment: "(?://|--)[^\\n]*|/\\*[\\s\\S]*?\\*/", string: '"[^"\\n]*"', keyword: "\\b(?:VAR|RETURN|IN|TRUE|FALSE|ASC|DESC|EVALUATE|DEFINE|MEASURE|ORDER BY)\\b|\\b[A-Z][A-Z\\d.]+(?=\\s*\\()" }),
  powerquery: grammar({ comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/", string: '#?"(?:""|[^"\\n])*"', keyword: `${words("and as each else error false if in is let meta not null or otherwise then true try type")}|\\b[A-Z]\\w+\\.[A-Z]\\w+(?=\\s*\\()` }),
  rattle: grammar({ comment: "//[^\\n]*", string: '"[^"\\n]*"', keyword: `#!?\\[[^\\]\\n]*\\]|${words("as assert bool const else enum ensures fn for ghost if impl let match mod move mut pub requires return self Self struct trait type u32 unsafe use while")}` }),
  antt: grammar({ comment: "--[^\\n]*", string: QUOTED, keyword: words("abbrev data elim from grind grind_qf in let mod omega pub record ruleset unfoldable use where") }),
  prisma: grammar({ comment: "//[^\\n]*", string: QUOTED, keyword: `@{1,2}[\\w.]+|${words("datasource enum generator model Boolean DateTime Decimal Float Int Json String")}` }),
  sql: grammar({ comment: "--[^\\n]*", string: "'[^'\\n]*'", keyword: words(SQL_WORDS) }, "gim"),
  yaml: grammar({ comment: HASH_COMMENT, string: QUOTED, keyword: `[\\w./-]+(?=:(?:\\s|$))|${words("true false null")}` }),
  dockerfile: grammar({ comment: HASH_COMMENT, string: QUOTED, keyword: words("ARG AS CMD COPY ENTRYPOINT ENV EXPOSE FROM HEALTHCHECK LABEL RUN USER VOLUME WORKDIR") }),
  starlark: grammar({ comment: HASH_COMMENT, string: QUOTED, keyword: words("load True False") }),
  toml: grammar({ comment: HASH_COMMENT, string: QUOTED, keyword: `^\\[[^\\]\\n]+\\]|${words("true false")}` }),
};
const ALIASES = { javascript: "js", typescript: "ts", py: "python", rs: "rust", sh: "bash" };

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
export const escapeHtml = (text) => String(text).replace(/[&<>"]/g, (character) => ESCAPES[character]);

export function highlight(code, language) {
  const pattern = GRAMMARS[ALIASES[language] ?? language];
  if (!pattern) return escapeHtml(code);

  let html = "";
  let end = 0;
  for (const match of code.matchAll(pattern)) {
    const [type] = Object.entries(match.groups).find(([, value]) => value !== undefined);
    html += `${escapeHtml(code.slice(end, match.index))}<span class="token-${type}">${escapeHtml(match[0])}</span>`;
    end = match.index + match[0].length;
  }
  return html + escapeHtml(code.slice(end));
}
