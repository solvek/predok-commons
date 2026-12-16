// The copy tool (tools/copy.mjs): a manifest, a write that is then up to date, a hand edit found and undone,
// stale files removed, the copies run under plain node, and the command line.
import { execFileSync, spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import {
  copyDifferences,
  parseManifest,
  wantedCopy,
  writeCopy,
} from "../tools/copy.mjs";

const SOURCE = resolve(import.meta.dirname, "..");
const SAMPLE = resolve(import.meta.dirname, "fan-chart-sample.json");
const roots: string[] = [];
function fresh(): string {
  const dir = mkdtempSync(join(tmpdir(), "commons-copy-"));
  roots.push(dir);
  return dir;
}
afterAll(() => {
  for (const dir of roots) rmSync(dir, { recursive: true, force: true });
});

const plugin = parseManifest(
  JSON.stringify({
    types: false,
    readme: "scripts/README.md",
    copy: [
      { from: "src/reports/kit", to: "scripts/kit" },
      { from: "src/reports/fan-chart", to: "scripts/fan-chart" },
    ],
  }),
);
const typed = parseManifest(
  JSON.stringify({
    types: true,
    readme: "src/shared/README.md",
    copy: [
      { from: "src/living.mjs", to: "src/shared/living.mjs" },
      { from: "src/html.mjs", to: "src/shared/html.mjs" },
    ],
  }),
);

describe("the manifest", () => {
  it("refuses a path that leaves the folder, an unknown key and an empty list", () => {
    const bad = (m: unknown): string => JSON.stringify(m);
    expect(() =>
      parseManifest(bad({ copy: [{ from: "../x", to: "y" }] })),
    ).toThrow();
    expect(() =>
      parseManifest(bad({ copy: [{ from: "x", to: "/y" }] })),
    ).toThrow();
    expect(() =>
      parseManifest(bad({ copy: [{ from: "x", to: "y" }], extra: 1 })),
    ).toThrow();
    expect(() => parseManifest(bad({ copy: [] }))).toThrow();
  });
});

describe("a copy", () => {
  it("writes what the manifest says, is then up to date, and a hand edit is found and undone", () => {
    const dir = fresh();
    const wanted = wantedCopy(SOURCE, plugin);
    expect(writeCopy(dir, wanted)).toHaveLength(wanted.files.size);
    expect(copyDifferences(dir, wanted)).toEqual([]);
    const [first] = [...wanted.files.keys()];
    if (first === undefined) throw new Error("nothing copied");
    writeFileSync(join(dir, first), "// edited by hand\n");
    expect(copyDifferences(dir, wanted)).toEqual([`write ${first}`]);
    writeCopy(dir, wanted);
    expect(copyDifferences(dir, wanted)).toEqual([]);
  });

  it("carries the library README and no test files, and declarations only when asked", () => {
    const wanted = wantedCopy(SOURCE, plugin);
    expect(wanted.files.get("scripts/README.md")?.toString()).toContain(
      "Do not edit",
    );
    expect([...wanted.files.keys()].some((p) => p.includes(".test."))).toBe(
      false,
    );
    expect([...wanted.files.keys()].some((p) => p.endsWith(".d.mts"))).toBe(
      false,
    );
    expect([...wantedCopy(SOURCE, typed).files.keys()].sort()).toEqual([
      "src/shared/README.md",
      "src/shared/html.d.mts",
      "src/shared/html.mjs",
      "src/shared/living.d.mts",
      "src/shared/living.mjs",
    ]);
  });

  it("removes a file of a copied folder that the source no longer has", () => {
    const wanted = wantedCopy(SOURCE, plugin);
    const dir = fresh();
    writeCopy(dir, wanted);
    const stale = join(dir, "scripts/kit/old.mjs");
    writeFileSync(stale, "x");
    expect(copyDifferences(dir, wanted)).toEqual([
      "remove scripts/kit/old.mjs",
    ]);
    writeCopy(dir, wanted);
    expect(existsSync(stale)).toBe(false);
  });

  it("runs under plain node with the command line the plugin's SKILL.md documents", () => {
    const dir = fresh();
    writeCopy(dir, wantedCopy(SOURCE, plugin));
    const render = join(dir, "scripts/fan-chart/render.mjs");
    const out = join(dir, "page.html");
    execFileSync(
      "node",
      [render, SAMPLE, out, "--lang", "en", "--date", "2026-12-16"],
      { cwd: dir },
    );
    expect(readFileSync(out, "utf8")).toContain("Ivan Testenko");
    const again = join(dir, "page2.html");
    execFileSync("node", [
      render,
      SAMPLE,
      "--out",
      again,
      "--lang",
      "en",
      "--date",
      "2026-12-16",
    ]);
    expect(readFileSync(again, "utf8")).toBe(readFileSync(out, "utf8"));
  });
});

describe("the command line", () => {
  it("writes, then --check passes, then fails after a hand edit", () => {
    const dir = fresh();
    writeFileSync(
      join(dir, "commons.json"),
      JSON.stringify({
        types: false,
        copy: [{ from: "src/html.mjs", to: "vendor/html.mjs" }],
      }),
    );
    const run = (...extra: string[]) =>
      spawnSync(
        "node",
        [
          join(SOURCE, "tools/copy.mjs"),
          "--manifest",
          join(dir, "commons.json"),
          ...extra,
        ],
        { encoding: "utf8" },
      );
    expect(run().status).toBe(0);
    expect(run("--check").status).toBe(0);
    writeFileSync(join(dir, "vendor/html.mjs"), "// edited\n");
    const failed = run("--check");
    expect(failed.status).toBe(1);
    expect(failed.stdout).toContain("write vendor/html.mjs");
    expect(run("--bogus").status).toBe(2);
  });
});
