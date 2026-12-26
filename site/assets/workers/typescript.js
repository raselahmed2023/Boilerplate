/* Checks the types like `tsc --strict`, shows the problems, and then runs the program. */
importScripts("console.js");
const send = bundle((message) => postMessage(message));
let ready = null;

// What the example programs may use besides the language itself.
const GLOBALS = `
declare const console: Record<"log" | "info" | "debug" | "warn" | "error" | "table", (...values: unknown[]) => void>;
declare function setTimeout(callback: () => void, delay?: number): number;
declare function clearTimeout(id: number | undefined): void;
declare function structuredClone<T>(value: T): T;
`;

async function load() {
  importScripts("{{typescript}}/typescript.js");
  const response = await fetch("{{typescript}}/libraries.json");
  if (!response.ok) throw new Error(`libraries.json: ${response.status}`);
  const files = { ...(await response.json()), "globals.d.ts": GLOBALS };
  const parsed = new Map();
  const options = {
    strict: true, noUncheckedIndexedAccess: true, target: ts.ScriptTarget.ES2023, module: ts.ModuleKind.ESNext,
    moduleDetection: ts.ModuleDetectionKind.Force, lib: ["lib.es2023.d.ts"], types: [],
  };

  return (code) => {
    let javascript = "";
    const host = {
      getSourceFile(name, target) {
        if (name === "main.ts") return ts.createSourceFile(name, code, target, true);
        const file = name.split("/").at(-1);
        if (files[file] === undefined) return undefined;
        if (!parsed.has(file)) parsed.set(file, ts.createSourceFile(name, files[file], target));
        return parsed.get(file);
      },
      writeFile: (_, text) => { javascript = text; },
      getDefaultLibFileName: () => "lib.es2023.d.ts",
      getCurrentDirectory: () => "",
      getCanonicalFileName: (name) => name,
      useCaseSensitiveFileNames: () => true,
      getNewLine: () => "\n",
      fileExists: (name) => name === "main.ts" || files[name.split("/").at(-1)] !== undefined,
      readFile: (name) => (name === "main.ts" ? code : files[name.split("/").at(-1)]),
    };
    const program = ts.createProgram(["main.ts", "globals.d.ts"], options, host);
    const problems = ts.getPreEmitDiagnostics(program).map((problem) => {
      const place = problem.file?.fileName === "main.ts" ? problem.file.getLineAndCharacterOfPosition(problem.start) : null;
      return `main.ts${place ? `:${place.line + 1}:${place.character + 1}` : ""} - error TS${problem.code}: ${ts.flattenDiagnosticMessageText(problem.messageText, "\n")}`;
    });
    program.emit();
    return { problems, javascript };
  };
}

onmessage = async ({ data }) => {
  let compile;
  try {
    compile = await (ready ??= load());
  } catch {
    ready = null;
    return send({ type: "unavailable" });
  }
  // The compiler stays loaded for the next run, but the timers of the last run must end.
  for (let id = setTimeout(() => {}); id > 0; id--) clearTimeout(id);
  captureConsole(send);
  send({ type: "start" });
  const { problems, javascript } = compile(data.code);
  for (const problem of problems) send({ type: "text", stream: "error", text: problem });
  await runModule(javascript, send);
  send({ type: "done" });
};
captureErrors(send);
