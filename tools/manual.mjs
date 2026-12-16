#!/usr/bin/env node
// Writes the English knowledge base as the manual of the predok skill (`src/manual/manual.mjs`) into a folder
// — in the plugin repository that is `skills/predok/references` — or checks that the folder is the same.
// Plain ESM, no dependencies, Node 20.
//
//   node tools/manual.mjs --out <dir> [--knowledge <dir>] [--origin <url>] [--check]
//
// --knowledge defaults to the `knowledge/` of the repository this tool lives in (the English pages are read
// from its `en/`), --origin to https://predok.ai. Every `.md` file under <dir> that the knowledge base no longer
// has is removed, so a page removed from the base leaves the skill too; other files are not touched. With
// --check nothing is written and the exit code is 1 when the folder differs. A link to Markdown or text on the
// site in the manual is an error: the skill must carry those pages itself.
import {
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { KNOWLEDGE_DIR } from "../src/knowledge.mjs";
import {
  SITE_ORIGIN,
  siteMarkdownLinks,
  skillManual,
} from "../src/manual/manual.mjs";
import { graphProblems, markdownFiles, readWiki } from "../src/manual/wiki.mjs";

/**
 * What differs between the manual and the folder: `write` the files to write (missing or changed), `remove`
 * the `.md` files the manual no longer has.
 */
export function manualChanges(manual, dir) {
  const write = [...manual].filter(
    ([file, text]) =>
      !existsSync(join(dir, file)) ||
      readFileSync(join(dir, file), "utf8") !== text,
  );
  const remove = existsSync(dir)
    ? markdownFiles(dir).filter((file) => !manual.has(file))
    : [];
  return { write: write.map(([file]) => file), remove };
}

function main() {
  const { values } = parseArgs({
    options: {
      out: { type: "string" },
      knowledge: { type: "string", default: KNOWLEDGE_DIR },
      origin: { type: "string", default: SITE_ORIGIN },
      check: { type: "boolean", default: false },
    },
    strict: true,
  });
  if (values.out === undefined || values.out === "") {
    console.error(
      "usage: node tools/manual.mjs --out <dir> [--knowledge <dir>] [--origin <url>] [--check]",
    );
    process.exit(2);
  }
  const dir = resolve(values.out);
  const wiki = readWiki(join(resolve(values.knowledge), "en"));
  const problems = graphProblems(wiki);
  if (problems.length > 0) {
    console.error(`the knowledge base is not sound:\n${problems.join("\n")}`);
    process.exit(1);
  }
  const manual = skillManual(wiki, values.origin);
  const bad = [...manual].flatMap(([file, text]) =>
    siteMarkdownLinks(text, values.origin).map((link) => `${file}: ${link}`),
  );
  if (bad.length > 0) {
    console.error(
      `links to Markdown on a site, the skill must carry these pages:\n${bad.join("\n")}`,
    );
    process.exit(1);
  }
  const { write, remove } = manualChanges(manual, dir);
  const changed = write.length + remove.length;
  if (values.check) {
    for (const file of write) console.log(`differs ${file}`);
    for (const file of remove) console.log(`extra ${file}`);
    console.log(`${String(manual.size)} pages, ${String(changed)} differ`);
    process.exit(changed === 0 ? 0 : 1);
  }
  mkdirSync(dir, { recursive: true });
  for (const file of write) {
    mkdirSync(dirname(join(dir, file)), { recursive: true });
    writeFileSync(join(dir, file), manual.get(file) ?? "");
    console.log(`write ${file}`);
  }
  for (const file of remove) {
    rmSync(join(dir, file));
    console.log(`remove ${file}`);
  }
  console.log(`${String(manual.size)} pages, ${String(changed)} changed`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
