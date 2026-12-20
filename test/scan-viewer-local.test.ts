// The viewer made on this computer (src/scan-viewer/local.mjs) and the FamilySearch scan through the user's Chrome
// (familysearch.mjs): the grid of tiles, the tab of Chrome over a fake DevTools protocol, the download with its
// refusals, the command line, the page with local tiles, and the sheet and the picture that accept them.
import { describe, expect, it } from "vitest";
import { pictureHtml } from "../src/scan-viewer/core.mjs";
import {
  downloadTiles,
  openTab,
  tileOf,
  tilePlan,
} from "../src/scan-viewer/familysearch.mjs";
import { makeLocalViewer, parseArgs } from "../src/scan-viewer/local.mjs";
import { scanBody } from "../src/scan-viewer/page.mjs";
import type { ScanSheet } from "../src/scan-viewer/sheet.mjs";
import { checkSheet, isRelative } from "../src/scan-viewer/sheet.mjs";

const APID = "3:1:3QHJ-57B4-7CY8";
const PAGE =
  "https://www.familysearch.org/ark:/61903/3:1:3QHJ-57B4-7CY8?view=explore";

type Status = (url: string) => number | null;

/** A Chrome that answers the DevTools protocol: every tile url loaded in the page gets `status(url)` (null: never ends). */
function fakeChrome(status: Status = () => 200) {
  const sent: { method: string; params: Record<string, unknown> }[] = [];
  const closed: string[] = [];
  class Socket {
    private readonly listeners = new Map<
      string,
      ((e: { data?: unknown }) => void)[]
    >();
    constructor(readonly url: string) {
      setTimeout(() => this.emit("open", {}), 0);
    }
    addEventListener(type: string, fn: (e: { data?: unknown }) => void): void {
      this.listeners.set(type, [...(this.listeners.get(type) ?? []), fn]);
    }
    private emit(type: string, e: { data?: unknown }): void {
      for (const fn of this.listeners.get(type) ?? []) fn(e);
    }
    private message(m: unknown): void {
      this.emit("message", { data: JSON.stringify(m) });
    }
    send(data: string): void {
      const m = JSON.parse(data) as {
        id: number;
        method: string;
        params: Record<string, unknown>;
      };
      sent.push({ method: m.method, params: m.params });
      setTimeout(() => {
        if (m.method === "Runtime.evaluate") {
          const urls = JSON.parse(
            /window\.__predokTiles=(\[.*?\])\.map/.exec(
              String(m.params.expression),
            )?.[1] ?? "[]",
          ) as string[];
          urls.forEach((url, i) => {
            const s = status(url);
            if (s === null) return;
            this.message({
              method: "Network.responseReceived",
              params: {
                requestId: `r${String(i)}`,
                response: { url, status: s },
              },
            });
            this.message({
              method: "Network.loadingFinished",
              params: { requestId: `r${String(i)}` },
            });
          });
          this.message({ id: m.id, result: { result: { value: true } } });
        } else if (m.method === "Network.getResponseBody") {
          this.message({
            id: m.id,
            result: {
              body: Buffer.from(`jpeg ${String(m.params.requestId)}`).toString(
                "base64",
              ),
              base64Encoded: true,
            },
          });
        } else if (
          m.method === "Page.navigate" &&
          m.params.url === "https://www.familysearch.org/broken"
        ) {
          this.message({ id: m.id, error: { message: "navigation failed" } });
        } else this.message({ id: m.id, result: {} });
      }, 0);
    }
    close(): void {
      closed.push(this.url);
    }
  }
  const fetchFn = async (url: string): Promise<Response> => {
    if (url.includes("/json/new"))
      return Response.json({
        id: "T1",
        webSocketDebuggerUrl: "ws://127.0.0.1:9222/devtools/page/T1",
      });
    if (url.includes("/json/close/")) {
      closed.push(url);
      return new Response("ok");
    }
    return new Response("no", { status: 404 });
  };
  return { sent, closed, WebSocket: Socket, fetch: fetchFn as typeof fetch };
}

const quick = { sleep: async () => undefined, settleMs: 0, stepMs: 1 };

describe("tilePlan and tileOf", () => {
  it("lays out the grid one level below the full size, as the core does", () => {
    const plan = tilePlan(6732, 5333);
    expect(plan.max).toBe(13);
    expect(plan.level).toBe(12);
    expect(plan.factor).toBe(2);
    expect([plan.cols, plan.rows]).toEqual([14, 11]);
    expect(plan.names).toHaveLength(154);
    expect(plan.names[0]).toBe("0_0");
    expect(plan.names.at(-1)).toBe("13_10");
  });
  it("takes a level between 8 and the full size", () => {
    expect(tilePlan(6732, 5333, 13)).toMatchObject({
      level: 13,
      cols: 27,
      rows: 21,
    });
    expect(tilePlan(6732, 5333, 99).level).toBe(13);
    expect(tilePlan(6732, 5333, 2)).toMatchObject({
      level: 8,
      factor: 32,
      cols: 1,
      rows: 1,
    });
  });
  it("refuses a size that is not a positive integer", () => {
    expect(() => tilePlan(0, 10)).toThrow(/positive integers/);
    expect(() => tilePlan(10.5, 10)).toThrow(/positive integers/);
  });
  it("reads the tile of an address of the level", () => {
    expect(tileOf("https://x/image_files/12/3_4.jpg", 12)).toBe("3_4");
    expect(tileOf("https://x/image_files/12/3_4.jpg?t=1", 12)).toBe("3_4");
    expect(tileOf("https://x/image_files/11/3_4.jpg", 12)).toBeNull();
    expect(tileOf("https://x/other.jpg", 12)).toBeNull();
    expect(tileOf(undefined, 12)).toBeNull();
  });
});

describe("openTab", () => {
  it("talks to a tab: answers, protocol errors and events", async () => {
    const chrome = fakeChrome();
    const tab = await openTab("http://127.0.0.1:9222/", chrome);
    await expect(tab.send("Page.enable")).resolves.toEqual({});
    await expect(
      tab.send("Page.navigate", { url: "https://www.familysearch.org/broken" }),
    ).rejects.toThrow("navigation failed");
    const heard: unknown[] = [];
    tab.on("Network.responseReceived", (p) => heard.push(p));
    await tab.send("Runtime.evaluate", {
      expression:
        'window.__predokTiles=["https://x/image_files/9/0_0.jpg"].map(',
    });
    expect(heard).toHaveLength(1);
    await tab.close();
    expect(chrome.closed).toContain("http://127.0.0.1:9222/json/close/T1");
  });
  it("talks only to a Chrome of this computer", async () => {
    await expect(
      openTab("http://example.com:9222", fakeChrome()),
    ).rejects.toThrow(/127\.0\.0\.1/);
    await expect(
      openTab("https://127.0.0.1:9222", fakeChrome()),
    ).rejects.toThrow(/127\.0\.0\.1/);
  });
  it("says how to start Chrome when nothing listens", async () => {
    const deps = {
      ...fakeChrome(),
      fetch: (async () => {
        throw new Error("ECONNREFUSED");
      }) as typeof fetch,
    };
    await expect(openTab("http://127.0.0.1:9222", deps)).rejects.toThrow(
      /remote-debugging-port/,
    );
  });
  it("needs a WebSocket", async () => {
    const { WebSocket: _unused, ...deps } = fakeChrome();
    void _unused;
    const saved = globalThis.WebSocket;
    // @ts-expect-error: the test takes away the global of Node 22
    globalThis.WebSocket = undefined;
    try {
      await expect(openTab("http://127.0.0.1:9222", deps)).rejects.toThrow(
        /Node 22/,
      );
    } finally {
      globalThis.WebSocket = saved;
    }
  });
});

describe("downloadTiles", () => {
  const job = {
    apid: APID,
    width: 1000,
    height: 800,
    level: 10,
    page: PAGE,
    dir: "/out/tiles",
    timeoutMs: 50,
  };

  it("opens the scan's page, loads every tile in it and writes their bytes", async () => {
    const chrome = fakeChrome();
    const written = new Map<string, string>();
    const got = await downloadTiles(job, {
      ...chrome,
      ...quick,
      write: async (path, bytes) => {
        written.set(path, Buffer.from(bytes).toString());
      },
    });
    expect(got).toEqual({
      level: 10,
      cols: 4,
      rows: 4,
      saved: 16,
      missing: [],
    });
    expect(
      chrome.sent.find((s) => s.method === "Page.navigate")?.params.url,
    ).toBe(PAGE);
    const evaluate = String(
      chrome.sent.find((s) => s.method === "Runtime.evaluate")?.params
        .expression,
    );
    expect(evaluate).toContain(`apid:${APID}/image_files/10/0_0.jpg`);
    expect([...written.keys()].sort()[0]).toBe("/out/tiles/10/0_0.jpg");
    expect(written.get("/out/tiles/10/0_0.jpg")).toMatch(/^jpeg r\d+$/);
    expect(chrome.closed).toContain("http://127.0.0.1:9222/json/close/T1");
  });

  it("lists the tiles that did not come", async () => {
    const chrome = fakeChrome((url) =>
      url.endsWith("/3_3.jpg") ? 404 : url.endsWith("/2_2.jpg") ? null : 200,
    );
    const got = await downloadTiles(job, {
      ...chrome,
      ...quick,
      write: async () => undefined,
    });
    expect(got.saved).toBe(14);
    expect(got.missing.sort()).toEqual(["2_2", "3_3"]);
  });

  it("asks to sign in when FamilySearch refuses, and closes the tab", async () => {
    const chrome = fakeChrome(() => 403);
    await expect(
      downloadTiles(job, { ...chrome, ...quick, write: async () => undefined }),
    ).rejects.toThrow(/sign in to FamilySearch/);
    expect(chrome.closed.length).toBeGreaterThan(0);
  });

  it("asks to sign in when no tile came at all", async () => {
    const chrome = fakeChrome(() => null);
    await expect(
      downloadTiles(job, { ...chrome, ...quick, write: async () => undefined }),
    ).rejects.toThrow(/no tile/);
  });

  it("opens only a page of FamilySearch and a FamilySearch image id", async () => {
    const chrome = fakeChrome();
    const deps = { ...chrome, ...quick, write: async () => undefined };
    await expect(
      downloadTiles({ ...job, page: "https://evil.example/x" }, deps),
    ).rejects.toThrow(/familysearch\.org/);
    await expect(
      downloadTiles({ ...job, page: undefined }, deps),
    ).rejects.toThrow(/familysearch\.org/);
    await expect(
      downloadTiles({ ...job, apid: "../x y" }, deps),
    ).rejects.toThrow(/FamilySearch image id/);
    expect(chrome.sent).toHaveLength(0);
  });
});

const SHEET = {
  version: 1,
  title: "Сповідні відомості 1912, 1203",
  original: PAGE,
  image: { width: 1000, height: 800, familysearch: APID },
  segments: [
    {
      id: "s1",
      kind: "record",
      polygon: [0.1, 0.1, 0.5, 0.1, 0.5, 0.3, 0.1, 0.3],
    },
    {
      id: "s2",
      kind: "line",
      parent: "s1",
      polygon: [0.1, 0.1, 0.5, 0.1, 0.5, 0.2, 0.1, 0.2],
      text: "Леонтій Григоріевъ Алексюкъ",
      people: [{ ref: "I1", name: "Леонтій Алексюк" }],
    },
  ],
};

function server(sheet: unknown, status = 200) {
  const asked: string[] = [];
  const chrome = fakeChrome();
  const fetchFn = async (
    url: string,
    init?: RequestInit,
  ): Promise<Response> => {
    if (url.startsWith("https://")) {
      asked.push(url);
      return status === 200
        ? Response.json(sheet)
        : new Response("no", { status });
    }
    return chrome.fetch(url, init);
  };
  const files = new Map<string, string>();
  return {
    asked,
    files,
    chrome,
    deps: {
      ...chrome,
      ...quick,
      fetch: fetchFn as typeof fetch,
      mkdir: async () => undefined,
      write: async (path: string, bytes: Uint8Array | string) => {
        files.set(
          path,
          typeof bytes === "string" ? bytes : Buffer.from(bytes).toString(),
        );
      },
    },
  };
}

describe("parseArgs", () => {
  it("takes a citation and the options", () => {
    expect(parseArgs(["c2119033"])).toMatchObject({
      citation: "C2119033",
      out: "scan-c2119033",
      lang: "uk",
      origin: "https://predok.ai",
      chrome: "http://127.0.0.1:9222",
      download: true,
    });
    expect(
      parseArgs([
        "C5",
        "--out",
        "x",
        "--lang",
        "en",
        "--level",
        "11",
        "--no-download",
        "--chrome",
        "http://localhost:9333",
      ]),
    ).toMatchObject({
      out: "x",
      lang: "en",
      level: 11,
      download: false,
      chrome: "http://localhost:9333",
    });
  });
  it("refuses what it does not know", () => {
    expect(() => parseArgs([])).toThrow(/citation/);
    expect(() => parseArgs(["I419"])).toThrow(/citation/);
    expect(() => parseArgs(["C1", "C2"])).toThrow(/one citation/);
    expect(() => parseArgs(["C1", "--lang", "ru"])).toThrow(/--lang/);
    expect(() => parseArgs(["C1", "--origin", "http://predok.ai"])).toThrow(
      /--origin/,
    );
    expect(() => parseArgs(["C1", "--level", "x"])).toThrow(/--level/);
    expect(() => parseArgs(["C1", "--out"])).toThrow(/needs a value/);
    expect(() => parseArgs(["C1", "--what"])).toThrow(/unknown option/);
  });
});

describe("makeLocalViewer", () => {
  const options = parseArgs(["C2119033", "--out", "/tmp/x"]);

  it("downloads the FamilySearch scan and writes a page over its tiles", async () => {
    const s = server(SHEET);
    const result = await makeLocalViewer(options, s.deps);
    expect(s.asked).toEqual(["https://predok.ai/e/c2119033/scan.json"]);
    expect(result).toEqual({
      page: "/tmp/x/index.html",
      picture: "familysearch",
    });
    const html = s.files.get("/tmp/x/index.html") ?? "";
    expect(html).toContain('data-tiles="tiles/"');
    expect(html).toContain('data-level="9"');
    expect(html).not.toContain("sg30p0.familysearch.org");
    expect(s.files.has("/tmp/x/tiles/9/0_0.jpg")).toBe(true);
  });

  it("writes the markup on a blank sheet and says why when Chrome is not there", async () => {
    const s = server(SHEET);
    s.deps.fetch = (async (url: string) => {
      if (url.startsWith("https://")) return Response.json(SHEET);
      throw new Error("ECONNREFUSED");
    }) as typeof fetch;
    const result = await makeLocalViewer(options, s.deps);
    expect(result.picture).toBe("none");
    expect(result.note).toMatch(/remote-debugging-port/);
    expect(s.files.get("/tmp/x/index.html")).toContain(
      "Леонтій Григоріевъ Алексюкъ",
    );
  });

  it("asks for the sheet in the language of the page", async () => {
    const s = server(SHEET);
    await makeLocalViewer(
      parseArgs(["C7", "--out", "/tmp/z", "--lang", "en", "--no-download"]),
      s.deps,
    );
    expect(s.asked).toEqual(["https://predok.ai/en/e/c7/scan.json"]);
    expect(s.files.get("/tmp/z/index.html")).toContain('<html lang="en">');
  });

  it("does not download with --no-download", async () => {
    const s = server(SHEET);
    const result = await makeLocalViewer(
      parseArgs(["C1", "--out", "/tmp/y", "--no-download"]),
      s.deps,
    );
    expect(result).toMatchObject({
      picture: "none",
      note: expect.stringMatching(/--no-download/) as unknown,
    });
    expect(s.chrome.sent).toHaveLength(0);
  });

  it("leaves an open image of the archive where it is", async () => {
    const s = server({
      ...SHEET,
      image: { width: 1000, height: 800, src: "https://archive.example/1.jpg" },
    });
    const result = await makeLocalViewer(options, s.deps);
    expect(result).toEqual({ page: "/tmp/x/index.html", picture: "archive" });
    expect(s.files.get("/tmp/x/index.html")).toContain(
      'src="https://archive.example/1.jpg"',
    );
    expect(s.chrome.sent).toHaveLength(0);
  });

  it("says when the citation has no markup and refuses a sheet that does not fit", async () => {
    await expect(
      makeLocalViewer(options, server(SHEET, 404).deps),
    ).rejects.toThrow(/no scan with markup/);
    await expect(
      makeLocalViewer(options, server(SHEET, 500).deps),
    ).rejects.toThrow(/HTTP 500/);
    await expect(
      makeLocalViewer(options, server({ version: 2 }).deps),
    ).rejects.toThrow(/does not fit/);
  });
});

describe("local tiles in the sheet and the picture", () => {
  it("accepts a relative folder only", () => {
    expect(isRelative("tiles/")).toBe(true);
    expect(isRelative("scan/tiles/")).toBe(true);
    for (const bad of [
      "tiles",
      "/tiles/",
      "../tiles/",
      "a/../b/",
      "https://x/",
      "//x/",
      "javascript:x/",
      5,
    ])
      expect(isRelative(bad), String(bad)).toBe(false);
    const sheet = {
      ...SHEET,
      image: { width: 10, height: 10, tiles: { base: "tiles/", level: 9 } },
    };
    expect(checkSheet(sheet)).toEqual([]);
    expect(
      checkSheet({
        ...sheet,
        image: { width: 10, height: 10, tiles: { base: "../t/", level: 9 } },
      }),
    ).toEqual([expect.stringMatching(/image\.tiles/) as unknown]);
    expect(
      checkSheet({
        ...sheet,
        image: { width: 10, height: 10, tiles: { base: "t/", level: 1.5 } },
      }),
    ).toHaveLength(1);
  });
  it("lays out tiles from a folder next to the page, never from another place", () => {
    expect(
      pictureHtml({ tiles: "tiles/", level: 9, width: 10, height: 10 }),
    ).toContain('data-tiles="tiles/" data-level="9"');
    expect(
      pictureHtml({ tiles: "../tiles/", width: 10, height: 10 }),
    ).toContain("g-blank");
    expect(
      pictureHtml({ tiles: "http://x/", width: 10, height: 10 }),
    ).toContain("g-blank");
  });
  it("uses the local tiles over the FamilySearch ones and the plain notes", () => {
    const html = scanBody(<ScanSheet>{
      ...SHEET,
      image: { ...SHEET.image, tiles: { base: "tiles/", level: 9 } },
    });
    expect(html).toContain('data-tiles="tiles/"');
    expect(html).not.toContain("FamilySearch показує скан лише");
  });
});
