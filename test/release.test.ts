// The release script (tools/release.sh, run by the Release workflow): in a clone of a scratch repository with a
// bare origin it tags a version raised by hand as it is, raises the last part for a change consumers take, does
// nothing for other changes or when main moved past the tested commit, and refuses without any tag.
import { execFileSync, spawnSync } from "node:child_process";
import {
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
  mkdirSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterAll, describe, expect, it } from "vitest";

const SCRIPT = resolve(import.meta.dirname, "../tools/release.sh");
const roots: string[] = [];
afterAll(() => {
  for (const dir of roots) rmSync(dir, { recursive: true, force: true });
});

function git(cwd: string, ...args: string[]): string {
  return execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
}

/** A bare origin and a clone of it with one commit at `version`, tagged v`tag` unless tag is null. */
function scratch(
  version: string,
  tag: string | null = version,
): { clone: string; origin: string } {
  const root = mkdtempSync(join(tmpdir(), "commons-release-"));
  roots.push(root);
  const origin = join(root, "origin.git");
  const clone = join(root, "clone");
  git(root, "init", "-q", "--bare", "-b", "main", origin);
  git(root, "clone", "-q", origin, clone);
  git(clone, "config", "user.name", "Test");
  git(clone, "config", "user.email", "test@example.com");
  git(clone, "checkout", "-q", "-b", "main");
  writeFileSync(
    join(clone, "package.json"),
    `{\n  "name": "x",\n  "version": "${version}"\n}\n`,
  );
  mkdirSync(join(clone, "knowledge"));
  writeFileSync(join(clone, "knowledge", "a.md"), "a\n");
  writeFileSync(join(clone, "README.md"), "readme\n");
  git(clone, "add", "-A");
  git(clone, "commit", "-q", "-m", "start");
  if (tag !== null) git(clone, "tag", `v${tag}`);
  git(clone, "push", "-q", "origin", "main", "--tags");
  return { clone, origin };
}

function commit(clone: string, file: string, text: string): string {
  mkdirSync(join(clone, file, ".."), { recursive: true });
  writeFileSync(join(clone, file), text);
  git(clone, "add", "-A");
  git(clone, "commit", "-q", "-m", `edit ${file}`);
  git(clone, "push", "-q", "origin", "main");
  return git(clone, "rev-parse", "HEAD");
}

function release(
  clone: string,
  tested: string,
): { status: number | null; out: string } {
  const run = spawnSync(SCRIPT, [tested], { cwd: clone, encoding: "utf8" });
  return { status: run.status, out: run.stdout + run.stderr };
}

const tags = (origin: string): string[] =>
  git(origin, "tag", "--list").split("\n").filter(Boolean).sort();
const versionOf = (dir: string): string =>
  (
    JSON.parse(readFileSync(join(dir, "package.json"), "utf8")) as {
      version: string;
    }
  ).version;

describe("tools/release.sh", () => {
  it("raises the last part and tags it after a change of knowledge/", () => {
    const { clone, origin } = scratch("0.8.6");
    const tested = commit(clone, "knowledge/a.md", "b\n");
    const run = release(clone, tested);
    expect(run.status, run.out).toBe(0);
    expect(run.out).toContain("Released v0.8.7.");
    expect(tags(origin)).toEqual(["v0.8.6", "v0.8.7"]);
    expect(git(origin, "rev-parse", "main")).toBe(
      git(origin, "rev-parse", "v0.8.7^{commit}"),
    );
    expect(git(origin, "rev-parse", "main^")).toBe(tested);
    expect(git(origin, "show", "main:package.json")).toContain(
      '"version": "0.8.7"',
    );
    expect(versionOf(clone)).toBe("0.8.7");
  });

  it("raises it for src/ and tools/ too", () => {
    for (const file of ["src/x.mjs", "tools/copy.mjs"]) {
      const { clone, origin } = scratch("1.2.9");
      const run = release(clone, commit(clone, file, "x\n"));
      expect(run.status, run.out).toBe(0);
      expect(tags(origin)).toContain("v1.2.10");
    }
  });

  it("tags a version raised by hand as it is, without a commit of its own", () => {
    const { clone, origin } = scratch("0.8.6");
    const tested = commit(
      clone,
      "package.json",
      '{\n  "name": "x",\n  "version": "0.9.0"\n}\n',
    );
    const run = release(clone, tested);
    expect(run.status, run.out).toBe(0);
    expect(tags(origin)).toEqual(["v0.8.6", "v0.9.0"]);
    expect(git(origin, "rev-parse", "v0.9.0^{commit}")).toBe(tested);
    expect(git(origin, "rev-parse", "main")).toBe(tested);
  });

  it("does nothing when nothing consumers take changed", () => {
    const { clone, origin } = scratch("0.8.6");
    for (const file of ["README.md", "test/a.test.ts", "tools/release.sh"]) {
      const run = release(clone, commit(clone, file, "y\n"));
      expect(run.status, run.out).toBe(0);
      expect(run.out).toContain("Nothing consumers take changed");
    }
    expect(tags(origin)).toEqual(["v0.8.6"]);
  });

  it("does nothing when main has moved past the tested commit", () => {
    const { clone, origin } = scratch("0.8.6");
    const tested = commit(clone, "knowledge/a.md", "b\n");
    commit(clone, "knowledge/a.md", "c\n");
    const run = release(clone, tested);
    expect(run.status, run.out).toBe(0);
    expect(run.out).toContain("has moved past");
    expect(tags(origin)).toEqual(["v0.8.6"]);
  });

  it("refuses without any v* tag", () => {
    const { clone } = scratch("0.1.0", null);
    const run = release(clone, commit(clone, "knowledge/a.md", "b\n"));
    expect(run.status).not.toBe(0);
    expect(run.out).toContain("No v* tag");
  });

  it("raises from the newest tag when package.json is behind it", () => {
    const { clone, origin } = scratch("0.8.6");
    git(clone, "tag", "v0.8.7", "HEAD");
    git(clone, "push", "-q", "origin", "v0.8.7");
    const run = release(clone, commit(clone, "knowledge/a.md", "b\n"));
    expect(run.status, run.out).toBe(0);
    expect(tags(origin)).toEqual(["v0.8.6", "v0.8.7", "v0.8.8"]);
    expect(git(origin, "show", "main:package.json")).toContain(
      '"version": "0.8.8"',
    );
  });
});
