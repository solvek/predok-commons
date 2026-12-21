// The fan chart page run in a DOM: its three views (fan, pedigree, rectangle), the view kept in the address, and what the
// pedigree draws (a box per person, a line from each child to each parent that shows the link by itself). jsdom has no
// layout, so what is checked is the drawn SVG, not its look. Fictional data (fan-chart-sample.json).
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { afterEach, describe, expect, it } from "vitest";
import { reportKind } from "../src/reports/kit/registry.mjs";

const SAMPLE = JSON.parse(
  readFileSync(new URL("./fan-chart-sample.json", import.meta.url), "utf8"),
) as unknown;
const kind = reportKind("fan-chart");

type Win = JSDOM["window"] & {
  setView: (v: string) => void;
  pick: (n: number, i: number) => void;
};

const open: JSDOM[] = [];
afterEach(() => {
  for (const dom of open.splice(0)) dom.window.close();
});

function load(hash = ""): { w: Win; d: Document; errors: string[] } {
  const errors: string[] = [];
  if (kind === undefined) throw new Error("no fan-chart kind");
  const html = kind.render(SAMPLE, { lang: "en", date: "2026-12-21" });
  const dom = new JSDOM(html, {
    url: `https://example.org/report.html${hash}`,
    runScripts: "dangerously",
    beforeParse(window) {
      window.matchMedia = () => ({ matches: false }) as MediaQueryList;
      window.addEventListener("error", (e) => errors.push(String(e.message)));
    },
  });
  open.push(dom);
  return { w: dom.window as unknown as Win, d: dom.window.document, errors };
}

const names = (g: Element): string[] =>
  [...g.querySelectorAll("g.w")].map((c) =>
    [...c.querySelectorAll("text")].map((t) => t.textContent).join(" "),
  );

describe("views", () => {
  it("opens the fan, with three view buttons", () => {
    const { d, errors } = load();
    expect(errors).toEqual([]);
    const buttons = [...d.querySelectorAll("#views button")];
    expect(buttons.map((b) => b.textContent)).toEqual([
      "Fan",
      "Pedigree",
      "Rectangle",
    ]);
    expect(d.getElementById("vFan")?.classList.contains("on")).toBe(true);
    expect(d.querySelectorAll("#fan g.w")).toHaveLength(7);
    expect(d.querySelectorAll("#tree g.w")).toHaveLength(0);
  });

  it("switches to the pedigree, draws only it and keeps it in the address", () => {
    const { w, d } = load();
    w.setView("tree");
    expect(d.getElementById("vTree")?.classList.contains("on")).toBe(true);
    expect(d.getElementById("vFan")?.classList.contains("on")).toBe(false);
    expect(d.querySelectorAll("#fan g.w")).toHaveLength(0);
    expect(d.querySelectorAll("#sq g.w")).toHaveLength(0);
    expect(d.querySelectorAll("#tree g.w")).toHaveLength(7);
    expect(w.location.hash).toBe("#v=tree");
    expect(d.getElementById("svg")?.getAttribute("aria-label")).toBe(
      "Pedigree chart of the confidence of the branches of the family tree",
    );
    w.setView("sq");
    expect(w.location.hash).toBe("#v=sq");
    expect(d.querySelectorAll("#tree g.w")).toHaveLength(0);
    w.setView("fan");
    expect(w.location.hash).toBe("");
  });

  it("opens the view and the centre named in the address", () => {
    const { d } = load("#n=3&v=tree");
    expect(d.getElementById("vTree")?.classList.contains("on")).toBe(true);
    const tree = d.getElementById("tree");
    if (!tree) throw new Error("no tree");
    expect(names(tree)[0]).toContain("Maria Zrazkova");
    expect(d.querySelectorAll("#tree g.w")).toHaveLength(3);
  });

  it("falls back to the fan for an unknown view", () => {
    const { w, d } = load();
    w.setView("cube");
    expect(d.getElementById("vFan")?.classList.contains("on")).toBe(true);
    expect(d.querySelectorAll("#fan g.w")).toHaveLength(7);
  });
});

describe("the pedigree", () => {
  function tree(): { w: Win; d: Document; g: Element } {
    const { w, d } = load("#v=tree");
    const g = d.getElementById("tree");
    if (!g) throw new Error("no tree");
    return { w, d, g };
  }

  it("draws a box for each person with the name and life years", () => {
    const { g } = tree();
    expect(g.querySelectorAll("g.w rect")).toHaveLength(7);
    const all = names(g).join(" | ");
    expect(all).toContain("Ivan Testenko 1900–1970");
    expect(all).toContain("Petro Testenko 1870–");
    expect(all).toContain("Maria Zrazkova ~1875–");
    expect(all).toContain("Stepan Zrazkov 1850– · 70%");
  });

  it("places the father's line above the mother's, the root in the first column", () => {
    const { g } = tree();
    const box = (n: number) => {
      const r = g.querySelector(`g.w[data-n="${String(n)}"] rect`);
      if (!r) throw new Error(`no box ${String(n)}`);
      return { x: Number(r.getAttribute("x")), y: Number(r.getAttribute("y")) };
    };
    expect(box(1).x).toBe(0);
    expect(box(2).x).toBeGreaterThan(box(1).x);
    expect(box(4).x).toBeGreaterThan(box(2).x);
    expect(box(2).y).toBeLessThan(box(3).y);
    expect(box(4).y).toBeLessThan(box(5).y);
    expect(box(5).y).toBeLessThan(box(6).y);
  });

  it("joins each child to each parent; the line shows the link by itself", () => {
    const { g } = tree();
    const lines = [...g.querySelectorAll("path.ln")];
    expect(lines.map((l) => l.getAttribute("data-n")).sort()).toEqual([
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
    ]);
    const style = (n: number) =>
      g
        .querySelector(`path.ln[data-n="${String(n)}"]`)
        ?.getAttribute("style") ?? "";
    expect(style(2)).toContain("stroke-dasharray:none"); // confirmed: solid
    expect(style(2)).toContain("stroke-width:2");
    expect(style(5)).toContain("stroke-dasharray:5 3"); // conjecture: dashed
    expect(style(7)).toContain("stroke-dasharray:1.5 3"); // no assertion: dotted
    expect(style(6)).toContain("#e8893a"); // disputed: the colour of the state
  });

  it("puts the ⇄ mark on the person in doubt and switches the candidate", () => {
    const { w, g } = tree();
    expect(g.querySelectorAll(".sw")).toHaveLength(1);
    expect(names(g).join(" | ")).toContain("Stepan Zrazkov");
    w.pick(3, 1);
    const after = names(g).join(" | ");
    expect(after).toContain("Pavlo Inshyi");
    expect(after).not.toContain("Stepan Zrazkov");
  });
});
