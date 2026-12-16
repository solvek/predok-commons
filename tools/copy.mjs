#!/usr/bin/env node
// Copies files of a checkout of this repository (or of any repository laid out the same way) into another
// repository by a manifest, or checks that the copy is the same. Plain ESM, no dependencies, Node 20.
//
//   node tools/copy.mjs --manifest <manifest.json> [--source <checkout>] [--dest <dir>] [--check]
//
// --source defaults to the repository this tool lives in, --dest to the folder of the manifest. Manifest:
//   { "types": false,                       // also copy the .d.mts declaration of every copied .mjs
//     "readme": "path/in/dest/README.md",   // optional: where `src/README.md` of the source goes
//     "copy": [ { "from": "src/reports/kit", "to": "skills/predok/scripts/kit" } ] }
// A `from` that is a folder is copied whole (tests and node_modules excluded) and the files of the same
// folder in the destination that the source no longer has are removed; a file is copied alone. Nothing else in
// the destination is touched. With --check nothing is written and the exit code is 1 when the copy differs.
// Paths in a manifest are inside the source and inside the destination: no leading `/` and no `..`.
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** Throws unless `path` stays inside its folder. */
function inside(path, what) {
  if (
    typeof path !== "string" ||
    path === "" ||
    path.startsWith("/") ||
    path.split("/").includes("..")
  ) {
    throw new Error(
      `${what}: "${String(path)}" is not a path inside the folder`,
    );
  }
  return path;
}

/** The manifest as a checked object; throws with the first thing that is wrong. */
export function parseManifest(json) {
  const raw = JSON.parse(json);
  if (raw === null || typeof raw !== "object" || Array.isArray(raw))
    throw new Error("manifest is not an object");
  const known = new Set(["source", "types", "readme", "copy"]);
  for (const key of Object.keys(raw))
    if (!known.has(key)) throw new Error(`manifest: unknown key "${key}"`);
  if (!Array.isArray(raw.copy) || raw.copy.length === 0)
    throw new Error("manifest: copy is an empty list");
  return {
    types: raw.types === true,
    readme: raw.readme === undefined ? undefined : inside(raw.readme, "readme"),
    copy: raw.copy.map((entry) => ({
      from: inside(entry?.from, "from"),
      to: inside(entry?.to, "to"),
    })),
  };
}

function skipped(name) {
  return name === "node_modules" || /\.test\.[cm]?[jt]s$/u.test(name);
}

function listFiles(dir, prefix) {
  return readdirSync(join(dir, prefix), { withFileTypes: true }).flatMap(
    (entry) => {
      if (skipped(entry.name)) return [];
      return entry.isDirectory()
        ? listFiles(dir, posix.join(prefix, entry.name))
        : [posix.join(prefix, entry.name)];
    },
  );
}

/** What the destination should hold: `files` by path in the destination, `owned` folders where strays go. */
export function wantedCopy(sourceDir, manifest) {
  const files = new Map();
  const owned = [];
  const keep = (name) => manifest.types || !name.endsWith(".d.mts");
  for (const { from, to } of manifest.copy) {
    const source = join(sourceDir, from);
    if (!existsSync(source)) throw new Error(`${from} is not in the source`);
    if (statSync(source).isDirectory()) {
      owned.push(to);
      for (const file of listFiles(source, "").filter(keep))
        files.set(posix.join(to, file), readFileSync(join(source, file)));
    } else {
      files.set(to, readFileSync(source));
      const declaration = source.replace(/\.mjs$/u, ".d.mts");
      if (manifest.types && declaration !== source && existsSync(declaration)) {
        files.set(to.replace(/\.mjs$/u, ".d.mts"), readFileSync(declaration));
      }
    }
  }
  if (manifest.readme !== undefined)
    files.set(
      manifest.readme,
      readFileSync(join(sourceDir, "src", "README.md")),
    );
  return { files, owned };
}

function existing(root, dir) {
  const here = join(root, dir);
  if (!existsSync(here)) return [];
  return readdirSync(here, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? existing(root, posix.join(dir, entry.name))
      : [posix.join(dir, entry.name)],
  );
}

/** One line for each difference between the wanted copy and `destDir`: `write <path>` or `remove <path>`. */
export function copyDifferences(destDir, wanted) {
  const lines = [];
  for (const [path, bytes] of [...wanted.files].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    const file = join(destDir, path);
    if (!existsSync(file) || !readFileSync(file).equals(bytes))
      lines.push(`write ${path}`);
  }
  for (const dir of wanted.owned) {
    for (const path of existing(destDir, dir))
      if (!wanted.files.has(path)) lines.push(`remove ${path}`);
  }
  return lines;
}

/** Makes `destDir` equal to the wanted copy; returns what it did. */
export function writeCopy(destDir, wanted) {
  const lines = copyDifferences(destDir, wanted);
  for (const line of lines) {
    const space = line.indexOf(" ");
    const action = line.slice(0, space);
    const path = line.slice(space + 1);
    const file = join(destDir, path);
    if (action === "remove") rmSync(file);
    else {
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, wanted.files.get(path));
    }
  }
  return lines;
}

function main(argv) {
  const options = {
    check: false,
    manifest: undefined,
    source: undefined,
    dest: undefined,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--check") options.check = true;
    else if (arg === "--manifest" || arg === "--source" || arg === "--dest")
      options[arg.slice(2)] = argv[++i];
    else throw new Error(`unknown argument ${arg}`);
  }
  if (options.manifest === undefined) {
    throw new Error(
      "usage: node tools/copy.mjs --manifest <manifest.json> [--source <checkout>] [--dest <dir>] [--check]",
    );
  }
  const manifestFile = resolve(options.manifest);
  const manifest = parseManifest(readFileSync(manifestFile, "utf8"));
  const sourceDir = resolve(
    options.source ?? join(dirname(fileURLToPath(import.meta.url)), ".."),
  );
  const destDir = resolve(options.dest ?? dirname(manifestFile));
  const wanted = wantedCopy(sourceDir, manifest);
  const lines = options.check
    ? copyDifferences(destDir, wanted)
    : writeCopy(destDir, wanted);
  for (const line of lines) console.log(line);
  if (options.check && lines.length > 0) {
    console.error(
      "the copy differs from the source (run without --check to write it)",
    );
    return 1;
  }
  console.log(
    lines.length === 0 ? "up to date" : `${String(lines.length)} changed`,
  );
  return 0;
}

if (
  process.argv[1] !== undefined &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 2;
  }
}
