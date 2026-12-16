// The manual of the predok skill: the English knowledge base as files, and the tool that writes them.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, posix } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { KNOWLEDGE_DIR } from "../src/knowledge.mjs";
import { parseSegments, viewText } from "../src/manual/audience.mjs";
import { siteMarkdownLinks, skillManual } from "../src/manual/manual.mjs";
import {
  graphProblems,
  parseFront,
  parseWikiFile,
  readWiki,
  Wiki,
  WIKI_RECORDS,
  WIKI_REGIONS,
} from "../src/manual/wiki.mjs";
import { manualChanges } from "../tools/manual.mjs";

const ORIGIN = "https://predok.test";

function page(file: string, title: string, body: string, extra = "") {
  const front = `---\ntitle: "${title}"\ndescription: "About ${title}"\nupdated: 2026-11-10\nstatus: draft\n${extra}---\n`;
  return parseWikiFile(file, front + body);
}

const wiki = new Wiki([
  page(
    "index.md",
    "Start",
    "# Start\n\nSee [books](sources/metric-books.md#parish).\n\n<!-- agents -->\n## For agents\n\nRead [all](/llms-full.txt) fresh each time.\n<!-- /agents -->\n",
  ),
  page("sources/index.md", "Sources", "# Sources\n\n[Books](metric-books.md)."),
  page(
    "sources/metric-books.md",
    "Metric books",
    "# Metric books\n\nBack to [start](../index.md), [card](/e/I1), [site](https://example.org/x.md).\n\n<!-- human -->\nSee the picture.\n<!-- /human -->\n<!-- agents -->\nAgents: check the scan.\n<!-- /agents -->\n<!-- awards -->\nUnits are awarded.\n<!-- /awards -->\n",
    "records: [metric-books]\nplaces: [P7]\nperiod: 1784-1938\nsee: [sources]\n",
  ),
]);

describe("the audience markers", () => {
  it("split a body and give each audience its view", () => {
    const segments = parseSegments(
      "x.md",
      "all\n<!-- human -->\npeople\n<!-- /human -->\n<!-- agents -->\nagents\n<!-- /agents -->\nend\n",
    );
    expect(viewText(segments, "agents")).toBe("all\nagents\nend\n");
    expect(viewText(segments, "human")).toBe("all\npeople\nend\n");
  });

  it("refuse a marker that is unknown, unclosed, nested or not alone", () => {
    expect(() => parseSegments("x.md", "<!-- soon -->\n")).toThrow(/unknown/);
    expect(() => parseSegments("x.md", "<!-- human -->\n")).toThrow(/unclosed/);
    expect(() => parseSegments("x.md", "<!-- /human -->\n")).toThrow(/closed/);
    expect(() =>
      parseSegments("x.md", "<!-- human -->\n<!-- agents -->\n"),
    ).toThrow(/nest/);
    expect(() => parseSegments("x.md", "text <!-- human -->\n")).toThrow(
      /alone/,
    );
  });
});

describe("the front matter", () => {
  it("reads scalars, quoted or not, and lists", () => {
    expect(
      parseFront(
        "x.md",
        "title: \"A, b: c\"\ndescription: 'It''s'\nupdated: 2026-01-02\nstatus: checked\nregions: [volyn, galicia]\nsee: []",
      ),
    ).toEqual({
      title: "A, b: c",
      description: "It's",
      updated: "2026-01-02",
      status: "checked",
      regions: ["volyn", "galicia"],
      see: [],
    });
  });

  it("refuses an unknown key or code, a repeat, a missing key and a bad range", () => {
    const base =
      'title: "T"\ndescription: "D"\nupdated: 2026-01-02\nstatus: draft\n';
    expect(() => parseFront("x.md", `${base}mood: sad`)).toThrow(/unknown/);
    expect(() => parseFront("x.md", `${base}regions: [mars]`)).toThrow(/code/);
    expect(() => parseFront("x.md", `${base}places: [Q1]`)).toThrow(/Pn/);
    expect(() => parseFront("x.md", `${base}see: [a, a]`)).toThrow(/repeats/);
    expect(() => parseFront("x.md", `${base}period: 1900-1800`)).toThrow(
      /range/,
    );
    expect(() => parseFront("x.md", `${base}title: "again"`)).toThrow(
      /repeated/,
    );
    expect(() => parseFront("x.md", "title: T")).toThrow(/no description/);
  });
});

describe("the manual from a small wiki", () => {
  const manual = skillManual(wiki, ORIGIN);

  it("has one file per page, at the path of the wiki file, and the catalog", () => {
    expect([...manual.keys()].sort()).toEqual([
      "catalog.md",
      "index.md",
      "sources/index.md",
      "sources/metric-books.md",
    ]);
  });

  it("links pages by relative paths and keeps the links for people absolute", () => {
    const text = manual.get("sources/metric-books.md") ?? "";
    expect(text.startsWith('---\ntitle: "Metric books"\n')).toBe(true);
    expect(text).toContain(`url: ${ORIGIN}/en/w/sources/metric-books\n`);
    expect(text).toContain(
      "records: [metric-books]\nperiod: 1784-1938\nplaces: [P7]\nsee: [index.md]\n",
    );
    expect(text).toContain("[start](../index.md)");
    expect(text).toContain(`[card](${ORIGIN}/en/e/I1)`);
    expect(text).toContain("[site](https://example.org/x.md)");
    expect(manual.get("index.md")).toContain(
      "[books](sources/metric-books.md#parish)",
    );
    expect(manual.get("sources/index.md")).toContain(
      "[Books](metric-books.md)",
    );
  });

  it("leaves out what is for people only and the blocks about units", () => {
    const text = manual.get("sources/metric-books.md") ?? "";
    expect(text).not.toContain("See the picture.");
    expect(text).not.toContain("Units are awarded.");
    expect(text).toContain("Agents: check the scan.");
    expect(text).not.toContain("<!--");
  });

  it("drops the rules of the root for agents that read the site, and lists every page", () => {
    const root = manual.get("index.md") ?? "";
    expect(root).not.toContain("For agents");
    expect(root).not.toContain("llms-full");
    expect(root).toContain("## Section tree");
    expect(root).toContain("- [Sources](sources/index.md) — About Sources");
    expect(root).toContain(
      "  - [Metric books](sources/metric-books.md) — About Metric books",
    );
  });

  it("ends a page with the pages that lead to it, and puts its places in the catalog", () => {
    expect(manual.get("sources/metric-books.md")).toContain(
      "## Linked from\n\n- [Sources](index.md)",
    );
    expect(manual.get("catalog.md")).toContain(
      "- P7 → [Metric books](sources/metric-books.md)",
    );
  });

  it("finds links that send an agent to Markdown on the site", () => {
    expect(
      siteMarkdownLinks(
        `[a](${ORIGIN}/w/index.md) [b](${ORIGIN}/llms.txt) [c](${ORIGIN}/en/w/x) [d](https://example.org/x.md)`,
        ORIGIN,
      ),
    ).toEqual([`${ORIGIN}/w/index.md`, `${ORIGIN}/llms.txt`]);
  });
});

describe("the manual from the English knowledge base", () => {
  const english = readWiki(join(KNOWLEDGE_DIR, "en"));
  const manual = skillManual(english, ORIGIN);

  it("has every region and every kind of record as a page, and sound `see`", () => {
    expect(graphProblems(english)).toEqual([]);
    for (const code of WIKI_REGIONS)
      expect(english.get(`regions/${code}`)).toBeDefined();
    for (const code of WIKI_RECORDS)
      expect(english.get(`sources/${code}`)).toBeDefined();
  });

  it("reads nothing from the site, and every link between pages leads to a file of the manual", () => {
    const broken: string[] = [];
    for (const [file, text] of manual) {
      expect(siteMarkdownLinks(text, ORIGIN), file).toEqual([]);
      expect(text, file).not.toContain("<!--");
      for (const match of text.matchAll(/\]\(([^)\s]+)\)/g)) {
        const href = match[1] ?? "";
        if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("#")) continue;
        const target = posix.normalize(
          posix.join(posix.dirname(file), href.split("#")[0] ?? ""),
        );
        if (!manual.has(target)) broken.push(`${file}: ${href}`);
      }
    }
    expect(broken).toEqual([]);
  });
});

describe("the tool", () => {
  const dirs: string[] = [];
  afterEach(() => {
    for (const dir of dirs.splice(0))
      rmSync(dir, { recursive: true, force: true });
  });

  it("finds what to write and what to remove, and leaves other files alone", () => {
    const dir = mkdtempSync(join(tmpdir(), "manual-"));
    dirs.push(dir);
    const manual = new Map([
      ["index.md", "a"],
      ["same.md", "b"],
    ]);
    writeFileSync(join(dir, "same.md"), "b");
    writeFileSync(join(dir, "old.md"), "c");
    writeFileSync(join(dir, "notes.txt"), "d");
    expect(manualChanges(manual, dir)).toEqual({
      write: ["index.md"],
      remove: ["old.md"],
    });
    expect(readFileSync(join(dir, "notes.txt"), "utf8")).toBe("d");
  });
});
