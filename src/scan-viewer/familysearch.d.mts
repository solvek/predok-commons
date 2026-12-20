export const TILE: 256;

export interface TilePlan {
  readonly max: number;
  readonly level: number;
  readonly factor: number;
  readonly cols: number;
  readonly rows: number;
  /** `<column>_<row>` of every tile. */
  readonly names: readonly string[];
}
/** The grid of the deep-zoom tiles of an image at a level (by default one below the full size, never below 8). */
export function tilePlan(
  width: number,
  height: number,
  level?: number,
): TilePlan;
/** `<column>_<row>` of a tile address of the level, or null. */
export function tileOf(url: unknown, level: number): string | null;

export interface CdpDeps {
  readonly fetch?: typeof fetch;
  readonly WebSocket?: new (url: string) => {
    addEventListener(type: string, fn: (e: { data?: unknown }) => void): void;
    send(data: string): void;
    close(): void;
  };
}
export interface CdpTab {
  send(
    method: string,
    params?: Record<string, unknown>,
  ): Promise<Record<string, unknown>>;
  on(method: string, fn: (params: Record<string, unknown>) => void): void;
  close(): Promise<void>;
}
/** A new tab of the Chrome listening for CDP at a local endpoint. */
export function openTab(endpoint: string, deps?: CdpDeps): Promise<CdpTab>;

export interface DownloadDeps extends CdpDeps {
  write(path: string, bytes: Uint8Array): Promise<void>;
  readonly sleep?: (ms: number) => Promise<void>;
  readonly settleMs?: number;
  readonly stepMs?: number;
}
/** Downloads the tiles of a FamilySearch image through the user's Chrome. */
export function downloadTiles(
  options: {
    apid: string;
    width: number;
    height: number;
    level?: number | undefined;
    page: string | undefined;
    dir: string;
    endpoint?: string;
    timeoutMs?: number;
  },
  deps: DownloadDeps,
): Promise<{
  level: number;
  cols: number;
  rows: number;
  saved: number;
  missing: string[];
}>;
