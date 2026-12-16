// The knowledge base: every language holds the same pages (a page without a translation is not published,
// so a translation is written together with the Ukrainian edit), and every page starts with front matter.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";
import { describe, expect, it } from "vitest";
import { KNOWLEDGE_DIR, KNOWLEDGE_LANGUAGES } from "../src/knowledge.mjs";

function pages(dir: string, prefix = ""): string[] {
  return readdirSync(join(dir, prefix), { withFileTypes: true }).flatMap(
    (entry) =>
      entry.isDirectory()
        ? pages(dir, posix.join(prefix, entry.name))
        : entry.name.endsWith(".md") &&
            posix.join(prefix, entry.name) !== "README.md"
          ? [posix.join(prefix, entry.name)]
          : [],
  );
}

describe("the knowledge base", () => {
  it("lies where the module says", () => {
    for (const language of KNOWLEDGE_LANGUAGES)
      expect(existsSync(join(KNOWLEDGE_DIR, language, "index.md"))).toBe(true);
  });

  it("has the same pages in every language", () => {
    const [source, ...rest] = KNOWLEDGE_LANGUAGES.map((language) =>
      pages(join(KNOWLEDGE_DIR, language)).sort(),
    );
    expect(source?.length).toBeGreaterThan(0);
    for (const other of rest) expect(other).toEqual(source);
  });

  it("starts every page with front matter", () => {
    for (const language of KNOWLEDGE_LANGUAGES)
      for (const page of pages(join(KNOWLEDGE_DIR, language)))
        expect(
          readFileSync(join(KNOWLEDGE_DIR, language, page), "utf8").startsWith(
            "---\n",
          ),
          `${language}/${page}`,
        ).toBe(true);
  });
});
