// The browser core of the scan viewer (src/scan-viewer/core.js) run in a DOM: the read-only page of a sheet and a
// page with an extension, as Gortach of Imennyk has. jsdom has no layout, so sizes are given and getBBox is a stub;
// what is checked is the behaviour: selection, keys, the look, the picture, the hooks of a host. Fictional scans.
import { JSDOM } from "jsdom";
import { afterEach, describe, expect, it } from "vitest";
import {
  keysDialog,
  markupSvg,
  pictureHtml,
  SCAN_STYLE,
  scanScript,
  sidePanel,
  viewportHtml,
} from "../src/scan-viewer/core.mjs";
import { renderScanPage } from "../src/scan-viewer/page.mjs";
import type { ScanSheet } from "../src/scan-viewer/sheet.mjs";

const rect = (x0: number, y0: number, x1: number, y1: number): number[] => [
  x0,
  y0,
  x1,
  y0,
  x1,
  y1,
  x0,
  y1,
];

function sheet(
  image: ScanSheet["image"] = {
    width: 3000,
    height: 2000,
    src: "https://archive.example.org/28.jpg",
  },
): ScanSheet {
  return {
    version: 1,
    title: "Сповідний розпис с. Вигадане, 1850",
    frame: 28,
    image,
    segments: [
      { id: "s1", kind: "record", polygon: rect(0.1, 0.1, 0.9, 0.3) },
      {
        id: "s2",
        kind: "line",
        parent: "s1",
        polygon: rect(0.1, 0.1, 0.9, 0.15),
        text: "Іванъ Петровъ 45",
      },
      {
        id: "s3",
        kind: "line",
        parent: "s1",
        polygon: rect(0.1, 0.16, 0.9, 0.2),
      },
      {
        id: "s4",
        kind: "line",
        polygon: rect(0.1, 0.5, 0.9, 0.55),
        text: "вдова Евдокія",
      },
    ],
    focus: "s2",
  };
}

type Win = JSDOM["window"] & {
  scanViewerHost?: unknown;
  scanViewerStart?: () => void;
};

const open: JSDOM[] = [];
afterEach(() => {
  for (const dom of open.splice(0)) dom.window.close();
  sessionStore.clear();
});

const sessionStore = new Map<string, string>();

/** A page in a DOM with the stubs of what jsdom lacks; `before` runs before the scripts (a host sets its hooks). */
async function load(
  html: string,
  before: (w: Win) => void = () => {},
): Promise<{ w: Win; d: Document; errors: string[] }> {
  const errors: string[] = [];
  const dom = new JSDOM(html, {
    url: "https://predok.example/e/c1/scan",
    runScripts: "dangerously",
    pretendToBeVisual: true,
    beforeParse(window) {
      const w = window as unknown as Win & {
        ResizeObserver: unknown;
        SVGElement: { prototype: { getBBox: () => unknown } };
        HTMLDialogElement: { prototype: { showModal: () => void } };
      };
      w.ResizeObserver = class {
        observe(): void {}
        disconnect(): void {}
      };
      // No layout in jsdom: every element is 1000 × 800, so the viewport has a size.
      for (const [name, value] of [
        ["clientWidth", 1000],
        ["clientHeight", 800],
      ] as const)
        Object.defineProperty(
          (window as unknown as { HTMLElement: { prototype: object } })
            .HTMLElement.prototype,
          name,
          {
            configurable: true,
            get: () => value,
          },
        );
      w.SVGElement.prototype.getBBox = () => ({
        x: 300,
        y: 200,
        width: 2400,
        height: 100,
      });
      w.HTMLDialogElement.prototype.showModal = function (this: {
        open: boolean;
      }) {
        this.open = true;
      };
      w.addEventListener("error", (e: ErrorEvent) => errors.push(e.message));
      before(w);
    },
  });
  open.push(dom);
  await new Promise((resolve) => setTimeout(resolve, 20));
  return { w: dom.window as unknown as Win, d: dom.window.document, errors };
}

function key(
  w: Win,
  code: string,
  mods: Partial<KeyboardEventInit> = {},
): void {
  w.document.dispatchEvent(
    new w.KeyboardEvent("keydown", {
      code,
      key: code,
      bubbles: true,
      cancelable: true,
      ...mods,
    }),
  );
}

const selected = (d: Document): string[] =>
  [...d.querySelectorAll("[data-blk].sel")].map(
    (b) => (b as HTMLElement).dataset.blk ?? "",
  );

describe("the read-only page in a browser", () => {
  it("opens at the focus, and ↑ ↓ walk the blocks in reading order", async () => {
    const { w, d, errors } = await load(renderScanPage(sheet()));
    expect(errors).toEqual([]);
    expect(selected(d)).toEqual(["s2"]);
    expect(
      d.querySelector('polygon[data-seg="s2"]')?.classList.contains("sel"),
    ).toBe(true);
    key(w, "ArrowDown");
    expect(selected(d)).toEqual(["s3"]);
    key(w, "ArrowDown");
    expect(selected(d)).toEqual(["s4"]);
    key(w, "ArrowDown"); // past the last block, with no next scan, nothing changes
    expect(selected(d)).toEqual(["s4"]);
    key(w, "ArrowUp");
    expect(selected(d)).toEqual(["s3"]);
    expect(w.location.search).toBe("?seg=s3");
  });

  it("selects a block and its segment on a click of the block", async () => {
    const { w, d } = await load(renderScanPage(sheet()));
    const block = d.querySelector('[data-blk="s4"] .g-tx') as HTMLElement;
    block.dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
    expect(selected(d)).toEqual(["s4"]);
    expect(
      d.querySelector('polygon[data-seg="s4"]')?.classList.contains("sel"),
    ).toBe(true);
  });

  it("changes the look with the keys and keeps it for the session of the tab", async () => {
    const { w, d } = await load(renderScanPage(sheet()));
    const pic = d.querySelector(".g-pic") as HTMLElement;
    key(w, "Slash", { ctrlKey: true });
    key(w, "KeyK", { ctrlKey: true });
    key(w, "KeyJ", { ctrlKey: true, shiftKey: true });
    expect(pic.style.filter).toBe("invert(1) brightness(1.1) contrast(0.9)");
    expect(
      JSON.parse(w.sessionStorage.getItem("gortach-look") ?? "{}"),
    ).toEqual({
      invert: true,
      brightness: 1.1,
      contrast: 0.9,
      turns: 0,
    });
    key(w, "KeyR", { shiftKey: true });
    expect(
      (d.querySelector(".vp-in") as HTMLElement).style.transform,
    ).toContain("rotate(90deg)");
  });

  it("leaves keys alone in a field, with Alt, and while a dialog is open", async () => {
    const { w, d } = await load(renderScanPage(sheet()));
    key(w, "ArrowDown", { altKey: true });
    expect(selected(d)).toEqual(["s2"]);
    key(w, "Slash", { key: "?" });
    expect((d.querySelector("dialog.g-keys") as HTMLDialogElement).open).toBe(
      true,
    );
    key(w, "ArrowDown");
    expect(selected(d)).toEqual(["s2"]);
  });

  it("goes full screen with F or ⛶ and back, through the host when there is one", async () => {
    const asked: boolean[] = [];
    const { w, d } = await load(renderScanPage(sheet()), (win) => {
      win.scanViewerHost = {
        fullscreen: (on: boolean) => (asked.push(on), true),
      };
    });
    const scan = d.querySelector(".g-scan") as HTMLElement;
    key(w, "KeyF");
    expect(scan.classList.contains("g-full")).toBe(true);
    (d.querySelector('[data-act="full"]') as HTMLButtonElement).click();
    expect(scan.classList.contains("g-full")).toBe(false);
    expect(asked).toEqual([true, false]);
  });

  it("opens links out of the viewer through the host when there is one", async () => {
    const opened: string[] = [];
    const page = renderScanPage({
      ...sheet(),
      segments: [
        {
          id: "s1",
          kind: "line",
          polygon: rect(0, 0, 1, 0.1),
          people: [
            { ref: "I1", name: "Іван", url: "https://predok.example/e/i1" },
          ],
        },
      ],
      focus: null,
    });
    const { w, d } = await load(page, (win) => {
      win.scanViewerHost = { openLink: (url: string) => opened.push(url) };
    });
    const link = d.querySelector("a[data-out]") as HTMLAnchorElement;
    const event = new w.MouseEvent("click", {
      bubbles: true,
      cancelable: true,
    });
    link.dispatchEvent(event);
    expect(opened).toEqual(["https://predok.example/e/i1"]);
    expect(event.defaultPrevented).toBe(true);
  });

  it("keeps the selection out of the address when asked", async () => {
    const page = renderScanPage(sheet(), { address: false });
    const { w } = await load(page);
    key(w, "ArrowDown");
    expect(w.location.search).toBe("");
  });

  it("lays out FamilySearch tiles hidden until they load, and says when none loads", async () => {
    const page = renderScanPage(
      sheet({
        width: 6575,
        height: 5225,
        familysearch: "3:1:3QHN-T7BW-4F4S-1",
      }),
    );
    const { d } = await load(page);
    const tiles = [...d.querySelectorAll(".g-tiles img")] as HTMLImageElement[];
    // Level 12 of 13: tiles of 512 px of the scan, 13 × 11.
    expect(tiles.length).toBe(13 * 11);
    expect(tiles[0]?.src).toBe(
      "https://sg30p0.familysearch.org/service/records/storage/deepzoomcloud/dz/v1/apid:3:1:3QHN-T7BW-4F4S-1/image_files/12/0_0.jpg",
    );
    expect(tiles[1]?.style.top).toBe(`${(256 - 1) * 2}px`);
    const scan = d.querySelector(".g-scan") as HTMLElement;
    tiles[0]?.dispatchEvent(new d.defaultView!.Event("error"));
    expect(scan.classList.contains("img-failed")).toBe(true);
    expect(d.querySelectorAll(".g-tiles img").length).toBe(13 * 11 - 1);
    tiles[1]?.dispatchEvent(new d.defaultView!.Event("load"));
    expect(scan.classList.contains("img-failed")).toBe(false);
    expect(scan.classList.contains("img-partial")).toBe(true);
    expect(tiles[1]?.classList.contains("ok")).toBe(true);
  });

  it("marks the scan when its image fails", async () => {
    const { d } = await load(renderScanPage(sheet()));
    d.querySelector(".g-pic")?.dispatchEvent(new d.defaultView!.Event("error"));
    expect(d.querySelector(".g-scan")?.classList.contains("img-failed")).toBe(
      true,
    );
  });
});

/** A page of Gortach's kind: the pieces of core.mjs, neighbour arrows and an extension with its own keys. */
function editingPage(extension: string): string {
  const svg = markupSvg(
    [
      { id: 1, kind: "line", polygon: rect(0.1, 0.1, 0.9, 0.2) },
      { id: 2, kind: "line", polygon: rect(0.1, 0.3, 0.9, 0.4) },
    ],
    1000,
    1000,
  );
  const viewport = viewportHtml({
    width: 1000,
    height: 1000,
    picture: pictureHtml({
      src: "/c/case/raw/2.jpg",
      width: 1000,
      height: 1000,
    }),
    svg,
    nav: '<a class="g-arrow" rel="prev" href="/c/case/scans/1">← 1</a><a class="g-arrow" rel="next" href="/c/case/scans/3">3 →</a>',
  });
  const body =
    '<section class="g-blk" data-blk="1" data-seg="1"><div class="g-tx">a</div></section><section class="g-blk" data-blk="2" data-seg="2"><div class="g-tx">b</div></section>';
  return `<!doctype html><html><head>${SCAN_STYLE}</head><body><div class="g-scan">${viewport}${sidePanel({ body })}${keysDialog([["Space", "check"]], "uk")}</div>${scanScript({ lang: "uk", extension })}</body></html>`;
}

describe("a page with an extension", () => {
  it("gives the extension its keys first, and the core the rest", async () => {
    const extension = `window.scanViewerExtension = (api) => {
      window.__inits = (window.__inits || 0) + 1;
      return { onKey: (act) => { if (act !== "check") return false; window.__checked = api.selected() && api.selected().dataset.blk; return true; } };
    };`;
    const { w, d, errors } = await load(editingPage(extension));
    expect(errors).toEqual([]);
    const win = w as unknown as { __inits: number; __checked?: string };
    expect(win.__inits).toBe(1);
    key(w, "ArrowDown");
    key(w, "Space");
    expect(win.__checked).toBe("1");
    key(w, "ArrowDown");
    expect(selected(d)).toEqual(["2"]);
  });

  it("goes to the neighbour scan past the last block, at its first block", async () => {
    const { w, d } = await load(editingPage(""));
    const went: string[] = [];
    // Outside the full screen `go` is a plain navigation; jsdom does not navigate, so the arrow's click is watched.
    d.querySelector('a.g-arrow[rel="next"]')?.addEventListener("click", (e) => {
      went.push((e.currentTarget as HTMLAnchorElement).href);
      e.preventDefault();
    });
    key(w, "ArrowRight");
    expect(went).toEqual(["https://predok.example/c/case/scans/3"]);
  });

  it("starts once even when asked again", async () => {
    const extension =
      "window.scanViewerExtension = () => { window.__inits = (window.__inits || 0) + 1; return {}; };";
    const { w } = await load(editingPage(extension));
    w.scanViewerStart?.();
    expect((w as unknown as { __inits: number }).__inits).toBe(1);
  });
});
