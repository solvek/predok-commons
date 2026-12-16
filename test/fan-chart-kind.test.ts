// The report kind fan-chart (openspec change html-reports): the check of the data, the text summary and the two pages.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { REPORT_KINDS, reportKind } from "../src/reports/kit/registry.mjs";

const SAMPLE = JSON.parse(
  readFileSync(new URL("./fan-chart-sample.json", import.meta.url), "utf8"),
) as Record<string, unknown>;
const kind = reportKind("fan-chart");

function need() {
  if (kind === undefined) throw new Error("no fan-chart kind");
  return kind;
}

describe("the registry", () => {
  it("lists the fan chart, and ids are unique and tool-safe", () => {
    expect(kind?.id).toBe("fan-chart");
    expect(new Set(REPORT_KINDS.map((k) => k.id)).size).toBe(
      REPORT_KINDS.length,
    );
    for (const k of REPORT_KINDS) expect(k.id).toMatch(/^[a-z]+(-[a-z]+)*$/);
  });
});

describe("validate", () => {
  it("accepts the sample", () => {
    expect(need().validate(SAMPLE)).toEqual([]);
  });

  it("names what is wrong, in a short list", () => {
    expect(need().validate({})).toEqual([
      "data.rows must be a non-empty array",
    ]);
    expect(need().validate({ rows: [{ n: 2, name: "A" }] })).toContain(
      "data.rows must hold the root, sector n = 1",
    );
    expect(need().validate({ rows: [{ n: 1, name: "A", l: 7 }] })).toContain(
      "rows[0].l must be 0, 1, 2 or 3",
    );
    expect(need().validate("rows")).toEqual([
      "data must be an object with rows",
    ]);
  });

  it("refuses a link that is not http(s): the page would run it", () => {
    const data = {
      rows: [{ n: 1, name: "A" }],
      cit: {
        c: { src: "S", note: "", links: [["x", "javascript:alert(1)", 0]] },
      },
    };
    expect(need().validate(data).join()).toContain("http(s)");
  });

  it("refuses keys that could leave an attribute of the page", () => {
    const data = {
      rows: [{ n: 1, name: "A" }],
      cit: { "a'b": { src: "S", note: "", links: [] } },
    };
    expect(need().validate(data).join()).toContain("characters outside");
  });

  it("refuses more rows than the limit", () => {
    const rows = Array.from({ length: 2049 }, (_, i) => ({
      n: i + 1,
      name: "A",
    }));
    expect(need().validate({ rows })).toEqual([
      "data.rows has more than 2048 rows",
    ]);
  });
});

describe("summary", () => {
  it("says who is at the centre and how sure the links are, in both languages", () => {
    const en = need().summary(SAMPLE, "en");
    expect(en).toContain("Ivan Testenko: 6 ancestors");
    expect(en).toContain(
      "2 confirmed, 2 probable, 1 conjecture, 1 no assertion",
    );
    expect(en).toContain("Disputed: 1, ambiguous: 1");
    expect(need().summary(SAMPLE, "uk")).toContain("2 підтверджено");
  });
});

describe("render", () => {
  it("bakes the data into a standalone page that loads nothing from outside", () => {
    const html = need().render(SAMPLE, { lang: "en", date: "2026-12-16" });
    expect(html).toContain("Ivan Testenko");
    expect(html).toContain("Confidence of the family tree");
    expect(html).not.toMatch(/__[A-Z0-9]+__/);
    expect(html).not.toMatch(/(src|href)="https?:/);
    expect(html).not.toContain("reportApp.waiting");
  });

  it("keeps a note that holds a closing script tag from ending the script", () => {
    const html = need().render(
      { rows: [{ n: 1, name: "A </script><b>x</b>" }] },
      { lang: "en" },
    );
    expect(html.match(/<\/script>/g)).toHaveLength(2);
    expect(html).toContain("A \\u003c/script>");
  });

  it("makes the app page without data, with the bridge and both languages", () => {
    const html = need().render(SAMPLE, { mode: "app" });
    expect(html).not.toContain("Ivan Testenko");
    expect(html).toContain("ui/initialize");
    expect(html).toContain("ui/open-link");
    expect(html).toContain('"uk":{');
    expect(html).toContain('"en":{');
    expect(html).not.toMatch(/__[A-Z0-9]+__/);
  });

  it("refuses an unknown language and a wrong number of generations", () => {
    expect(() => need().render(SAMPLE, { lang: "xx" })).toThrow(
      /Unknown language/,
    );
    expect(() => need().render(SAMPLE, { show: 9 })).toThrow(/--show/);
  });
});
