import type { DownloadDeps } from "./familysearch.mjs";

export interface LocalOptions {
  citation: string;
  out: string;
  lang: "uk" | "en" | "pl";
  origin: string;
  chrome: string;
  level: number | undefined;
  download: boolean;
}
/** The options of the command line; throws with the usage on a mistake. */
export function parseArgs(argv: readonly string[]): LocalOptions;
/** Makes the page of one citation on this computer; the FamilySearch scan through the user's Chrome. */
export function makeLocalViewer(
  options: LocalOptions,
  deps: DownloadDeps & {
    fetch: typeof fetch;
    mkdir(path: string): Promise<unknown>;
    write(path: string, bytes: Uint8Array | string): Promise<void>;
  },
): Promise<{
  page: string;
  picture: "familysearch" | "archive" | "none";
  note?: string;
}>;
