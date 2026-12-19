// The scan viewer shared by Gortach of Imennyk and the read-only viewer of Predok: the look and the keys (moved from
// Gortach with their tests), the sheet, the pieces of the page and the read-only page. Fictional scans only.
import { Script } from "node:vm";
import { describe, expect, it } from "vitest";
import {
  adjustLook,
  homeView,
  hotkeyAction,
  lookFilter,
  PLAIN_LOOK,
  readLook,
  turnBox,
  turnTransform,
  type KeyPress,
} from "../src/scan-viewer/look.mjs";
import {
  coreKeys,
  DEFAULT_WIDTH_SHARE,
  keysDialog,
  layerBoxes,
  pictureNotes,
  scanLabels,
  sidePanel,
  viewportHtml,
  familySearchTiles,
  markupSvg,
  pictureHtml,
  scanScript,
  segmentPoints,
} from "../src/scan-viewer/core.mjs";
import {
  checkSheet,
  sheetBlocks,
  type ScanSheet,
} from "../src/scan-viewer/sheet.mjs";
import { renderScanPage, scanBody } from "../src/scan-viewer/page.mjs";

const press = (
  code: string,
  key: string,
  mods: Partial<KeyPress> = {},
): KeyPress => ({
  code,
  key,
  ctrlKey: false,
  shiftKey: false,
  altKey: false,
  metaKey: false,
  ...mods,
});

describe("hotkeyAction", () => {
  it("reads the keys of the viewer of FamilySearch", () => {
    const ctrl = { ctrlKey: true };
    const ctrlShift = { ctrlKey: true, shiftKey: true };
    const shift = { shiftKey: true };
    expect(hotkeyAction(press("Slash", "/", ctrl))).toBe("invert");
    expect(hotkeyAction(press("KeyK", "k", ctrl))).toBe("brighter");
    expect(hotkeyAction(press("KeyJ", "j", ctrl))).toBe("darker");
    expect(hotkeyAction(press("KeyK", "K", ctrlShift))).toBe("more-contrast");
    expect(hotkeyAction(press("KeyJ", "J", ctrlShift))).toBe("less-contrast");
    expect(hotkeyAction(press("Equal", "="))).toBe("zoom-in");
    expect(hotkeyAction(press("Equal", "+", shift))).toBe("zoom-in");
    expect(hotkeyAction(press("NumpadAdd", "+"))).toBe("zoom-in");
    expect(hotkeyAction(press("Minus", "-"))).toBe("zoom-out");
    expect(hotkeyAction(press("KeyR", "R", shift))).toBe("turn");
    expect(hotkeyAction(press("ArrowUp", "ArrowUp", shift))).toBe("pan-up");
    expect(hotkeyAction(press("ArrowDown", "ArrowDown", shift))).toBe(
      "pan-down",
    );
    expect(hotkeyAction(press("ArrowLeft", "ArrowLeft", shift))).toBe(
      "pan-left",
    );
    expect(hotkeyAction(press("ArrowRight", "ArrowRight", shift))).toBe(
      "pan-right",
    );
    expect(hotkeyAction(press("KeyD", "D", shift))).toBe("download");
    expect(hotkeyAction(press("ArrowLeft", "ArrowLeft"))).toBe("prev-scan");
    expect(hotkeyAction(press("ArrowRight", "ArrowRight"))).toBe("next-scan");
  });

  it("reads the keys of the blocks and the help", () => {
    expect(hotkeyAction(press("ArrowUp", "ArrowUp"))).toBe("prev-block");
    expect(hotkeyAction(press("ArrowDown", "ArrowDown"))).toBe("next-block");
    expect(hotkeyAction(press("Space", " "))).toBe("check");
    expect(hotkeyAction(press("Enter", "Enter"))).toBe("edit");
    expect(hotkeyAction(press("NumpadEnter", "Enter"))).toBe("edit");
    expect(
      hotkeyAction(press("ArrowLeft", "ArrowLeft", { ctrlKey: true })),
    ).toBe("prev-doubt");
    expect(
      hotkeyAction(press("ArrowRight", "ArrowRight", { ctrlKey: true })),
    ).toBe("next-doubt");
    expect(
      hotkeyAction(press("ArrowRight", "ArrowRight", { metaKey: true })),
    ).toBe("next-doubt");
    expect(
      hotkeyAction(
        press("ArrowRight", "ArrowRight", { ctrlKey: true, shiftKey: true }),
      ),
    ).toBeNull();
    expect(hotkeyAction(press("Slash", "?", { shiftKey: true }))).toBe("help");
    expect(hotkeyAction(press("Slash", "/", { shiftKey: true }))).toBe("help");
    // «?» on the Ukrainian layout is Shift+7.
    expect(hotkeyAction(press("Digit7", "?", { shiftKey: true }))).toBe("help");
  });

  it("reads letters by the physical key, so a Ukrainian layout works too", () => {
    expect(hotkeyAction(press("KeyK", "л", { ctrlKey: true }))).toBe(
      "brighter",
    );
    expect(hotkeyAction(press("KeyR", "К", { shiftKey: true }))).toBe("turn");
    expect(hotkeyAction(press("Slash", ".", { ctrlKey: true }))).toBe("invert");
  });

  it("takes Cmd for Ctrl, and leaves other keys and Alt to the browser", () => {
    expect(hotkeyAction(press("KeyK", "k", { metaKey: true }))).toBe(
      "brighter",
    );
    expect(
      hotkeyAction(press("KeyK", "k", { ctrlKey: true, altKey: true })),
    ).toBeNull();
    expect(
      hotkeyAction(press("ArrowLeft", "ArrowLeft", { altKey: true })),
    ).toBeNull();
    expect(hotkeyAction(press("KeyR", "r"))).toBeNull();
    expect(hotkeyAction(press("KeyD", "d"))).toBeNull();
    expect(hotkeyAction(press("Equal", "=", { ctrlKey: true }))).toBeNull();
    expect(
      hotkeyAction(press("Slash", "?", { ctrlKey: true, shiftKey: true })),
    ).toBeNull();
  });
});

describe("the look of the image", () => {
  it("steps brightness and contrast by 0.1 between 0.2 and 3", () => {
    let look = PLAIN_LOOK;
    look = adjustLook(adjustLook(look, "brighter"), "brighter");
    expect(look.brightness).toBe(1.2);
    look = adjustLook(look, "less-contrast");
    expect(look.contrast).toBe(0.9);
    for (let i = 0; i < 40; i++) look = adjustLook(look, "brighter");
    expect(look.brightness).toBe(3);
    for (let i = 0; i < 40; i++) look = adjustLook(look, "darker");
    expect(look.brightness).toBe(0.2);
    for (let i = 0; i < 40; i++) look = adjustLook(look, "more-contrast");
    expect(look.contrast).toBe(3);
  });

  it("inverts and turns by quarters, and leaves the look for other actions", () => {
    const inverted = adjustLook(PLAIN_LOOK, "invert");
    expect(inverted.invert).toBe(true);
    expect(adjustLook(inverted, "invert").invert).toBe(false);
    let look = PLAIN_LOOK;
    for (const turns of [1, 2, 3, 0]) {
      look = adjustLook(look, "turn");
      expect(look.turns).toBe(turns);
    }
    expect(adjustLook(look, "zoom-in")).toBe(look);
  });

  it("is a filter on the image only when it is not plain", () => {
    expect(lookFilter(PLAIN_LOOK)).toBe("");
    expect(
      lookFilter({ invert: true, brightness: 1.2, contrast: 0.8, turns: 1 }),
    ).toBe("invert(1) brightness(1.2) contrast(0.8)");
    expect(lookFilter({ ...PLAIN_LOOK, turns: 2 })).toBe("");
  });

  it("is read back from the session, and anything else is the plain look", () => {
    const look = { invert: true, brightness: 1.5, contrast: 0.7, turns: 3 };
    expect(readLook(JSON.stringify(look))).toEqual(look);
    for (const text of [
      null,
      "",
      "not json",
      "null",
      "[]",
      JSON.stringify({ ...look, turns: 4 }),
      JSON.stringify({ ...look, brightness: 9 }),
      JSON.stringify({ ...look, contrast: "1" }),
      JSON.stringify({ ...look, invert: 1 }),
    ])
      expect(readLook(text)).toEqual(PLAIN_LOOK);
  });
});

describe("the turn of a scan", () => {
  const W = 600;
  const H = 400;
  const box: [number, number, number, number] = [10, 20, 30, 40];

  it("moves a box into the frame of the turned scan", () => {
    expect(turnBox(box, 0, W, H)).toEqual(box);
    expect(turnBox(box, 1, W, H)).toEqual([H - 20 - 40, 10, 40, 30]);
    expect(turnBox(box, 2, W, H)).toEqual([W - 10 - 30, H - 20 - 40, 30, 40]);
    expect(turnBox(box, 3, W, H)).toEqual([20, W - 10 - 30, 40, 30]);
  });

  it("keeps the turned scan in its own frame: the corners stay inside", () => {
    for (const turns of [1, 2, 3]) {
      const [x, y, w, h] = turnBox([0, 0, W, H], turns, W, H);
      expect([x, y]).toEqual([0, 0]);
      expect([w, h]).toEqual(turns === 2 ? [W, H] : [H, W]);
    }
  });

  it("turns back with the remaining quarters over the turned size", () => {
    const point: [number, number, number, number] = [123, 45, 0, 0];
    for (const turns of [0, 1, 2, 3]) {
      const turned = turnBox(point, turns, W, H);
      const odd = turns % 2 === 1;
      expect(
        turnBox(turned, (4 - turns) % 4, odd ? H : W, odd ? W : H),
      ).toEqual(point);
    }
  });

  it("is a CSS transform that matches turnBox", () => {
    expect(turnTransform(0, W, H)).toBe("");
    expect(turnTransform(1, W, H)).toBe("translate(400px,0px) rotate(90deg)");
    expect(turnTransform(2, W, H)).toBe(
      "translate(600px,400px) rotate(180deg)",
    );
    expect(turnTransform(3, W, H)).toBe("translate(0px,600px) rotate(270deg)");
    // rotate(90deg) maps (x, y) to (−y, x); the translation then gives what turnBox gives.
    const [x, y] = [10, 20];
    expect([H + -y, x]).toEqual(turnBox([x, y, 0, 0], 1, W, H).slice(0, 2));
  });
});

describe("the default scale", () => {
  it("shows the given share of the width of the scan from the top left corner", () => {
    expect(DEFAULT_WIDTH_SHARE).toBe(0.5);
    // A scan of 5943 × 4667 in a viewport 1000 pixels wide: half of the width fills it.
    const view = homeView(1000, 760, 5943, DEFAULT_WIDTH_SHARE, null, null);
    expect(view.tx).toBe(0);
    expect(view.ty).toBe(0);
    expect(5943 * DEFAULT_WIDTH_SHARE * view.scale).toBeCloseTo(1000);
  });

  it("puts a segment in the centre at the scale kept, smaller only when it does not fit", () => {
    const box = [2000, 1000, 400, 100] as const;
    const kept = homeView(1000, 800, 5943, 0.5, box, 0.5);
    expect(kept.scale).toBe(0.5);
    expect(kept.tx + (2000 + 200) * 0.5).toBeCloseTo(500);
    expect(kept.ty + (1000 + 50) * 0.5).toBeCloseTo(400);
    const wide = homeView(1000, 800, 5943, 0.5, [0, 0, 4000, 100], 0.5);
    expect(wide.scale).toBeCloseTo(900 / 4000);
    const typical = homeView(1000, 800, 5943, 0.5, box, null);
    expect(typical.scale).toBeCloseTo(1000 / (5943 * 0.5));
  });
});

describe("the full screen key", () => {
  it("is F by the physical key, alone", () => {
    const press = (mods: Partial<KeyPress> = {}): KeyPress => ({
      code: "KeyF",
      key: "а",
      ctrlKey: false,
      shiftKey: false,
      altKey: false,
      metaKey: false,
      ...mods,
    });
    expect(hotkeyAction(press())).toBe("full");
    expect(hotkeyAction(press({ ctrlKey: true }))).toBeNull();
    expect(hotkeyAction(press({ shiftKey: true }))).toBeNull();
  });
});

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

/** A fictional confession list: a household (record) with two lines, a word in the first line, a lone line. */
function sample(): ScanSheet {
  return {
    version: 1,
    title: "Сповідний розпис с. Вигадане, 1850",
    frame: 28,
    page: "n_028",
    source: {
      ref: "S812",
      title: "Сповідний розпис с. Вигадане, 1850",
      url: "https://predok.ai/e/s812",
    },
    citation: { ref: "C5001", url: "https://predok.ai/e/c5001" },
    original: "https://archive.example.org/1-77-1234/n_028.jpg",
    image: {
      width: 3000,
      height: 4000,
      src: "https://archive.example.org/1-77-1234/n_028.jpg",
    },
    segments: [
      {
        id: 1,
        kind: "record",
        polygon: rect(0.1, 0.2, 0.9, 0.3),
        events: [
          { ref: "E77", label: "Двір 12", url: "https://predok.ai/e/e77" },
        ],
      },
      {
        id: 2,
        kind: "line",
        parent: 1,
        polygon: rect(0.1, 0.2, 0.9, 0.225),
        text: "Іванъ Петровъ Вигаданий 45",
        people: [
          {
            ref: "I419",
            name: "Іван Петрович Вигаданий",
            role: "голова",
            url: "https://predok.ai/e/i419",
          },
        ],
      },
      {
        id: 3,
        kind: "word",
        parent: 2,
        polygon: rect(0.1, 0.2, 0.2, 0.225),
        text: "Петровъ",
        people: [{ ref: "I420", name: "Петро" }],
      },
      { id: 4, kind: "line", parent: 1, polygon: rect(0.1, 0.23, 0.9, 0.255) },
      {
        id: 5,
        kind: "line",
        polygon: rect(0.1, 0.5, 0.9, 0.525),
        text: "<script>alert(1)</script>",
      },
    ],
    focus: 2,
  };
}

describe("the sheet", () => {
  it("accepts a good sheet and names what is wrong in a bad one", () => {
    expect(checkSheet(sample())).toEqual([]);
    expect(checkSheet(null)).toEqual(["the sheet must be an object"]);
    const bad = {
      ...sample(),
      version: 2,
      original: "javascript:alert(1)",
      image: {
        width: 0,
        height: 10,
        src: "file:///etc/passwd",
        familysearch: "a b",
      },
      focus: 99,
      segments: [
        { id: 1, kind: "box", polygon: [0, 0, 2, 0] },
        { id: 1, kind: "line", parent: 7, polygon: rect(0, 0, 1, 1), text: 5 },
      ],
    };
    const problems = checkSheet(bad);
    for (const part of [
      "version must be 1",
      "original must be an http(s) address",
      "image.width and image.height must be positive integers",
      "image.src must be an http(s) or data:image address",
      "image.familysearch must be the id of a FamilySearch image",
      "segments[0].kind must be record, line or word",
      "segments[0].polygon must be [x, y, …] of at least three points in 0–1",
      "segments[1].id repeats",
      "segments[1].text must be a text",
      "segments[1].parent names no segment",
      "focus names no segment",
    ])
      expect(problems).toContain(part);
  });

  it("makes blocks: a record with its lines, a lone line, and words in their line", () => {
    const blocks = sheetBlocks(sample());
    expect(blocks.map((b) => b.segment.id)).toEqual([1, 5]);
    expect(blocks[0]?.children.map((b) => b.segment.id)).toEqual([2, 4]);
    const line = blocks[0]?.children[0];
    expect(line?.words.map((w) => w.id)).toEqual([3]);
    expect(line?.people.map((p) => p.ref)).toEqual(["I419", "I420"]);
    expect(blocks[0]?.events.map((e) => e.ref)).toEqual(["E77"]);
  });
});

describe("the pieces of a page", () => {
  it("puts polygons in pixels, from pairs or a flat list", () => {
    expect(segmentPoints([0.1, 0.2, 0.5, 0.2, 0.5, 0.25], 1000, 2000)).toBe(
      "100,400 500,400 500,500",
    );
    expect(
      segmentPoints(
        [
          [0.1, 0.2],
          [0.5, 0.2],
          [0.5, 0.25],
        ],
        1000,
        2000,
      ),
    ).toBe("100,400 500,400 500,500");
  });

  it("draws records under lines and lines under words, and escapes the titles", () => {
    const svg = markupSvg(
      [
        { id: 3, kind: "word", polygon: rect(0, 0, 0.1, 0.1), title: "<b>" },
        { id: 1, kind: "record", polygon: rect(0, 0, 1, 1) },
        { id: 2, kind: "line", polygon: rect(0, 0, 1, 0.1) },
        { id: 4, kind: "line", polygon: null },
      ],
      100,
      100,
    );
    expect([...svg.matchAll(/data-seg="(\d)"/g)].map((m) => m[1])).toEqual([
      "1",
      "2",
      "3",
    ]);
    expect(svg).toContain("<title>&lt;b&gt;</title>");
  });

  it("gives the picture: an image, tiles of FamilySearch or a blank sheet", () => {
    expect(
      pictureHtml({ src: "https://a.example/1.jpg", width: 10, height: 20 }),
    ).toContain('<img class="g-pic" src="https://a.example/1.jpg"');
    expect(
      pictureHtml({ src: "javascript:x", width: 10, height: 20 }),
    ).toContain("g-blank");
    expect(
      pictureHtml({ src: "/c/case/raw/1.jpg", width: 10, height: 20 }),
    ).toContain('src="/c/case/raw/1.jpg"');
    expect(
      pictureHtml({ src: "//evil.example/1.jpg", width: 10, height: 20 }),
    ).toContain("g-blank");
    const tiles = familySearchTiles("3:1:3QHN-T7BW-4F4S-1");
    expect(tiles).toBe(
      "https://sg30p0.familysearch.org/service/records/storage/deepzoomcloud/dz/v1/apid:3:1:3QHN-T7BW-4F4S-1/image_files/",
    );
    expect(pictureHtml({ tiles, width: 10, height: 20 })).toContain(
      `data-tiles="${tiles}"`,
    );
    expect(() => familySearchTiles("../x?y")).toThrow();
  });

  it("puts the functions of the keys and the core into a script that parses", () => {
    const html = scanScript({ lang: "en" });
    const source = html.slice(
      html.indexOf("<script>") + "<script>".length,
      html.lastIndexOf("</script>"),
    );
    for (const fn of [
      "hotkeyAction",
      "adjustLook",
      "lookFilter",
      "readLook",
      "turnBox",
      "turnTransform",
      "homeView",
    ])
      expect(source).toContain(`function ${fn}(`);
    expect(source).toContain('const SCAN_UI = {"blocks":"⟨ blocks"}');
    expect(() => new Script(source)).not.toThrow();
  });

  it("lists the core keys in each language", () => {
    for (const lang of ["uk", "en", "pl"])
      expect(coreKeys(lang).length).toBe(14);
  });
});

describe("the read-only page", () => {
  it("shows the image, the markup and the blocks with the people, events and links", () => {
    const html = renderScanPage(sample(), { lang: "uk" });
    expect(html).toContain(
      '<img class="g-pic" src="https://archive.example.org/1-77-1234/n_028.jpg"',
    );
    expect(html).toContain('data-sel="2"');
    expect((html.match(/<polygon /g) ?? []).length).toBe(5);
    expect(html).toContain(
      '<section class="g-blk k-record" id="s1" data-blk="1" data-seg="1">',
    );
    expect(html).toContain(
      'Іванъ <mark id="s3" data-seg="3">Петровъ</mark> Вигаданий 45',
    );
    expect(html).toContain(
      '<a href="https://predok.ai/e/i419" data-out target="_blank" rel="noopener">Іван Петрович Вигаданий</a>',
    );
    expect(html).toContain("без транскрипції");
    expect(html).toContain("Відкрити скан в архіві");
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).not.toContain("<script>alert(1)");
  });

  it("speaks the language asked for", () => {
    expect(scanBody(sample(), { lang: "en" })).toContain(
      "Open the scan at the archive",
    );
    expect(scanBody(sample(), { lang: "pl" })).toContain(
      "Otwórz skan w archiwum",
    );
  });

  it("takes FamilySearch tiles and says where to see the scan when they do not load", () => {
    const sheet = {
      ...sample(),
      image: {
        width: 6575,
        height: 5225,
        familysearch: "3:1:3QHN-T7BW-4F4S-1",
      },
    };
    const html = scanBody(sheet, { lang: "uk" });
    expect(html).toContain("g-tiles");
    expect(html).toContain("FamilySearch показує скан лише на своєму сайті");
    expect(html).not.toContain("Shift + D");
  });

  it("shows the markup on a blank sheet without an image, and keeps the address bar when asked", () => {
    const sheet = { ...sample(), image: { width: 3000, height: 4000 } };
    const html = scanBody(sheet, { lang: "uk", address: false });
    expect(html).toContain("g-blank");
    expect(html).toContain("розмітку показано на порожньому аркуші");
    expect(html).toContain('data-address="off"');
  });

  it("refuses a sheet that does not fit", () => {
    expect(() =>
      scanBody({
        ...sample(),
        segments: [{ id: 1, kind: "x", polygon: [] }],
      } as unknown as ScanSheet),
    ).toThrow(/does not fit/);
  });

  it("drops links that are not http(s)", () => {
    const sheet = sample();
    const evil = {
      ...sheet,
      segments: sheet.segments.map((s) =>
        s.id === 2
          ? {
              ...s,
              people: [{ ref: "I1", name: "X", url: "javascript:alert(1)" }],
            }
          : s,
      ),
    };
    const html = scanBody(evil, {});
    expect(html).not.toContain("javascript:");
  });
});

describe("more of the pieces", () => {
  it("falls back to Ukrainian for a language it does not speak", () => {
    expect(scanLabels("de").record).toBe("запис");
    expect(coreKeys("de")).toEqual(coreKeys("uk"));
  });

  it("escapes the rows of the help and splits keys into kbd", () => {
    const html = keysDialog([["Ctrl + <x>", 'a "b"']], "en");
    expect(html).toContain("<kbd>Ctrl</kbd> + <kbd>&lt;x&gt;</kbd>");
    expect(html).toContain("<td>a &quot;b&quot;</td>");
    expect(html).toContain('data-look="plain"');
    expect(html).toContain("Hot keys");
  });

  it("builds the viewport with its sizes, selection, arrows and address switch", () => {
    const html = viewportHtml({
      width: 30,
      height: 40,
      picture: "P",
      svg: "S",
      nav: "N",
      selected: "s<1",
      share: 0.25,
    });
    expect(html).toContain(
      'data-sw="30" data-sh="40" data-share="0.25" data-sel="s&lt;1"',
    );
    expect(html).toContain(
      '<div class="vp-in" style="width:30px;height:40px">PS</div>',
    );
    expect(html).toContain(
      '<nav class="vp-nav" aria-label="Сусідні скани">N</nav>',
    );
    expect(html).not.toContain("data-address");
    expect(
      viewportHtml({
        width: 1,
        height: 1,
        picture: "",
        svg: "",
        address: false,
      }),
    ).toContain('data-address="off"');
    expect(
      viewportHtml({ width: 1, height: 1, picture: "", svg: "" }),
    ).not.toContain("vp-nav");
  });

  it("builds the panel, the layer boxes and the notes of a failed picture", () => {
    const html = sidePanel({
      head: "H",
      body: "B",
      attrs: ' data-x="1"',
      lang: "pl",
    });
    expect(html).toContain(
      '<aside class="g-scan-side" aria-label="Odczytane na skanie" data-x="1">',
    );
    expect(html).toContain(
      '<div class="g-side-head">H<button type="button" class="g-keys-open"',
    );
    expect(html).toContain('<div class="g-side-body">B</div>');
    expect(layerBoxes("en")).toContain('data-layer="word" checked> word');
    expect(pictureNotes("en")).toContain('class="g-note g-imgfail"');
    expect(pictureNotes("en")).toContain('class="g-note g-imgpart"');
  });

  it("puts the extension of a page before the core, and closes no script early", () => {
    const html = scanScript({ extension: 'window.x = "</script><b>";' });
    expect(html.match(/<\/script>/g)?.length).toBe(1);
    expect(html.indexOf("window.x")).toBeLessThan(
      html.indexOf("The browser core of the scan viewer"),
    );
  });
});

describe("more of the sheet", () => {
  it("names lists that are not arrays and a segment that is not an object", () => {
    const sheet = {
      ...sample(),
      focus: null,
      segments: [
        null,
        { id: 1, kind: "line", polygon: rect(0, 0, 1, 1), people: {} },
      ],
    };
    expect(checkSheet(sheet)).toEqual([
      "segments[0] must be an object",
      "segments[1].people must be an array",
    ]);
    expect(checkSheet({ ...sample(), segments: "x" })).toEqual([
      "segments must be an array",
    ]);
    expect(checkSheet([])).toEqual(["the sheet must be an object"]);
  });

  it("gives a word under a word to their line, and leaves out a word without a line", () => {
    const sheet: ScanSheet = {
      version: 1,
      image: { width: 10, height: 10 },
      segments: [
        { id: "l", kind: "line", polygon: rect(0, 0, 1, 0.1), text: "a b" },
        {
          id: "w1",
          kind: "word",
          parent: "l",
          polygon: rect(0, 0, 0.1, 0.1),
          text: "a",
        },
        {
          id: "w2",
          kind: "word",
          parent: "w1",
          polygon: rect(0, 0, 0.05, 0.1),
          events: [{ ref: "E1", label: "x" }],
        },
        { id: "w3", kind: "word", polygon: rect(0.5, 0, 0.6, 0.1) },
      ],
    };
    const [line] = sheetBlocks(sheet);
    expect(sheetBlocks(sheet)).toHaveLength(1);
    expect(line?.words.map((w) => w.id)).toEqual(["w1", "w2"]);
    expect(line?.events.map((e) => e.ref)).toEqual(["E1"]);
  });

  it("puts a line whose parent is a line on its own", () => {
    const sheet: ScanSheet = {
      version: 1,
      image: { width: 10, height: 10 },
      segments: [
        { id: "a", kind: "line", polygon: rect(0, 0, 1, 0.1) },
        { id: "b", kind: "line", parent: "a", polygon: rect(0, 0.2, 1, 0.3) },
      ],
    };
    expect(sheetBlocks(sheet).map((b) => b.segment.id)).toEqual(["a", "b"]);
  });
});
