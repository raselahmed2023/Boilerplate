/*
 * Turns the lessons' Markdown into HTML. It knows only what the lessons use,
 * and it never passes on HTML from the files: everything is escaped.
 */
import { escapeHtml, highlight } from "./assets/highlight.js";

// The same rule that GitHub uses for the address of a heading.
export const slugify = (title) =>
  title.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, "").replaceAll(" ", "-");

// Splits a file into its introduction and its "## " parts.
export function parseDocument(source) {
  const doc = { title: "", intro: [], parts: [] };
  let part = null;
  let inCode = false;
  let inContents = false;

  for (const line of source.replace(/\r\n?/g, "\n").split("\n")) {
    if (line.startsWith("```")) inCode = !inCode;
    if (!inCode) {
      if (line.startsWith("# ")) {
        doc.title = line.slice(2).trim();
        continue;
      }
      if (line.startsWith("[English](")) continue;

      // The list of topics is for GitHub. The website has a menu.
      if (/^<!-- \/?contents -->$/.test(line)) inContents = line === "<!-- contents -->";
      if (inContents || line === "<!-- /contents -->") continue;

      if (line.startsWith("## ")) {
        const title = line.slice(3).trim();
        part = { id: slugify(title), level: null, title, lines: [] };
        doc.parts.push(part);
        continue;
      }
      const meta = part && line.match(/^<!--\s*id:\s*([\w-]+)\s*(?:;\s*level:\s*(beginner|intermediate|advanced)\s*)?-->$/);
      if (meta) {
        part.id = meta[1];
        part.level = meta[2] ?? null;
        continue;
      }
    }
    (part ? part.lines : doc.intro).push(line);
  }
  return doc;
}

export const plainText = (text) =>
  text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1").replace(/(?<![\w*])\*([^*\s][^*]*)\*/g, "$1").replace(/`+/g, "").replace(/\s+/g, " ").trim();

/* `resolve` turns a link from the file into an address of the website. */
export function createRenderer({ resolve = (href) => href, copyLabel = "Copy" } = {}) {
  function inline(text) {
    const pattern = /(?<!`)(`+)(?!`)(.+?)(?<!`)\1(?!`)|\*\*(.+?)\*\*|\*([^*\s][^*]*)\*|\[((?:`[^`]*`|[^\]])+)\]\(([^)\s]+)\)/g;
    let html = "";
    let end = 0;
    for (const match of text.matchAll(pattern)) {
      html += escapeHtml(text.slice(end, match.index));
      end = match.index + match[0].length;
      const [, , code, bold, italic, label, href] = match;

      if (code) html += `<code translate="no">${escapeHtml(code.replace(/^ (.*`.*) $/, "$1"))}</code>`;
      else if (bold) html += `<strong>${inline(bold)}</strong>`;
      else if (italic) html += `<em>${inline(italic)}</em>`;
      else html += link(label, href);
    }
    return html + escapeHtml(text.slice(end));
  }

  function link(label, href) {
    const target = resolve(href);
    if (!/^(https?:\/\/|mailto:|\/|#)/.test(target)) throw new Error(`Link to an unknown place: ${href}`);
    return `<a href="${escapeHtml(target)}">${inline(label)}</a>`;
  }

  function table(rows) {
    // Split on pipes, except escaped ones (\|).
    const cells = (row) =>
      row.trim().replace(/^\||(?<!\\)\|$/g, "").split(/(?<!\\)\|/).map((cell) => inline(cell.trim().replaceAll("\\|", "|")));
    const [head, , ...body] = rows;
    return `<div class="table-wrap" tabindex="0"><table>
<thead><tr>${cells(head).map((cell) => `<th scope="col">${cell}</th>`).join("")}</tr></thead>
<tbody>${body.map((row) => `<tr>${cells(row).map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("\n")}</tbody>
</table></div>`;
  }

  function codeBlock(code, language, title = "") {
    // A diagram with a file name is about the text itself, so show both.
    const picture = language === "mermaid" ? diagram(code) : "";
    if (picture && !title) return picture;
    return `<figure class="code">
<figcaption><span lang="en" translate="no">${escapeHtml(title || language)}</span><button type="button" class="copy">${escapeHtml(copyLabel)}</button></figcaption>
<pre tabindex="0" lang="en" translate="no"><code>${highlight(code, language)}</code></pre>
</figure>${picture}`;
  }

  // An entity diagram becomes one card for each table, and a list of the lines between them.
  function diagram(code) {
    const tables = [...code.matchAll(/^ +(\w+) \{\n([\s\S]*?)^ +\}/gm)].map(([, name, body]) => {
      const columns = body.trim().split("\n").map((line) => {
        const [type, column, keys = ""] = line.trim().match(/^(\S+) (\S+)\s*(.*)$/).slice(1);
        return `<li><span>${escapeHtml(column)}${keys ? ` <b>${escapeHtml(keys)}</b>` : ""}</span> <i>${escapeHtml(type)}</i></li>`;
      });
      return `<li class="entity"><strong>${escapeHtml(name)}</strong><ul>${columns.join("")}</ul></li>`;
    });
    const ends = { "||": "1", "o|": "0–1", "|o": "0–1", "o{": "0–n", "}o": "0–n", "|{": "1–n", "}|": "1–n" };
    const lines = [...code.matchAll(/^ +(\w+) (\S\S)--(\S\S) (\w+) : "?([^"\n]+)"?$/gm)].map(([, from, left, right, to, label]) =>
      `<li><b>${escapeHtml(from)}</b> <span>${ends[left]}</span> ${escapeHtml(label)} <span>${ends[right]}</span> <b>${escapeHtml(to)}</b></li>`);
    if (tables.length + lines.length === 0) throw new Error("The diagram has a form that the website can't show");
    return `<div class="diagram" lang="en" translate="no">${tables.length > 0 ? `<ul class="entities">${tables.join("")}</ul>` : ""}${lines.length > 0 ? `<ul class="relations">${lines.join("")}</ul>` : ""}</div>`;
  }

  // Gives back a list: the main text first, then each example or mistake box.
  function sections(lines) {
    const result = [{ type: "main", html: [] }];
    let target = result[0];
    let i = 0;
    const startsBlock = (line) => /^(```|#{2,4} |[-*] |\d+\. |> ?|\||<!--)/.test(line);

    const readList = (tag, marker) => {
      const items = [];
      while (i < lines.length && marker.test(lines[i])) {
        const item = [lines[i++].replace(marker, "")];
        const extra = [];
        // Lines that are indented belong to the item, also after an empty line.
        while (i < lines.length && (/^\s{2,}\S/.test(lines[i]) || (!lines[i].trim() && /^(\s{2,}\S|\s*$)/.test(lines[i + 1] ?? "x")))) {
          const line = lines[i++].replace(/^ {2,3}/, "");
          (extra.length > 0 || !line.trim() || line.startsWith("```") ? extra : item).push(line);
        }
        items.push(`<li>${inline(item.join(" "))}${blocks(extra)}</li>`);
        if (!lines[i]?.trim() && marker.test(lines[i + 1] ?? "")) i++;
      }
      return `<${tag}>${items.join("\n")}</${tag}>`;
    };

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) {
        i++;
      } else if (line.startsWith("```")) {
        const [, language, title] = line.match(/^```(\S*)\s*(.*)$/);
        const code = [];
        i++;
        while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
        i++;
        target.html.push(codeBlock(code.join("\n"), language, title.trim()));
      } else if (line.startsWith("<!--")) {
        const section = line.match(/^<!--\s*(example|mistake)\s*-->$/);
        if (section) result.push(target = { type: section[1], html: [] });
        i++;
      } else if (/^#{2,4} /.test(line)) {
        const level = line.indexOf(" ");
        const title = line.slice(level + 1).trim();
        // A new "###" heading ends the current example or mistake box.
        if (level === 3 && target.type !== "main" && target.html.length > 0) result.push(target = { type: "main", html: [] });
        // A lesson is a page of its own, so its "###" headings become <h2>.
        target.html.push(`<h${level - 1} id="${escapeHtml(slugify(title))}">${inline(title)}</h${level - 1}>`);
        i++;
      } else if (/^[-*] /.test(line)) {
        target.html.push(readList("ul", /^[-*] /));
      } else if (/^\d+\. /.test(line)) {
        target.html.push(readList("ol", /^\d+\. /));
      } else if (line.startsWith("|")) {
        const rows = [];
        while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
        target.html.push(table(rows));
      } else if (line.startsWith(">")) {
        const quote = [];
        while (i < lines.length && lines[i].startsWith(">")) quote.push(lines[i++].replace(/^> ?/, ""));
        target.html.push(`<blockquote>${blocks(quote)}</blockquote>`);
      } else {
        const paragraph = [lines[i++]];
        while (i < lines.length && lines[i].trim() && !startsBlock(lines[i])) paragraph.push(lines[i++]);
        target.html.push(`<p>${inline(paragraph.join(" "))}</p>`);
      }
    }
    return result.map(({ type, html }) => ({ type, html: html.join("\n") }));
  }

  const wrap = ({ type, html }) => (type === "main" ? html : `<section class="${type}">\n${html}\n</section>`);
  const blocks = (lines) => sections(lines).map(wrap).join("\n");

  return { inline, blocks, sections, wrap, codeBlock };
}
