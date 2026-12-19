export const DEFAULT_WIDTH_SHARE: number;
export const SCAN_LANGS: readonly string[];
export interface ScanLabels {
  readonly record: string;
  readonly line: string;
  readonly word: string;
  readonly side: string;
  readonly keys: string;
  readonly blocks: string;
  readonly imgFailed: string;
  readonly imgPartial: string;
  readonly noImage: string;
  readonly hint: string;
  readonly [key: string]: string;
}
export function scanLabels(lang?: string): ScanLabels;
/** The rows of the help for the keys the core does: `[keys, what]`. */
export function coreKeys(lang?: string): readonly (readonly [string, string])[];
export function keysDialog(
  rows: readonly (readonly [string, string])[],
  lang?: string,
): string;
export function segmentPoints(
  polygon: readonly number[] | readonly (readonly [number, number])[],
  width: number,
  height: number,
): string;
export function markupSvg(
  segments: readonly {
    readonly id: string | number;
    readonly kind: string;
    readonly polygon:
      readonly number[] | readonly (readonly [number, number])[] | null;
    readonly title?: string;
  }[],
  width: number,
  height: number,
): string;
export function familySearchTiles(apid: string): string;
export function pictureHtml(picture: {
  src?: string | null | undefined;
  tiles?: string | undefined;
  level?: number | undefined;
  width: number;
  height: number;
  alt?: string;
}): string;
export function viewportHtml(viewport: {
  width: number;
  height: number;
  picture: string;
  svg: string;
  nav?: string;
  selected?: string | number | null;
  share?: number;
  address?: boolean;
  lang?: string;
}): string;
export function pictureNotes(lang?: string): string;
export function layerBoxes(lang?: string): string;
export function sidePanel(panel: {
  head?: string;
  body: string;
  lang?: string;
  attrs?: string;
}): string;
export const SCAN_STYLE: string;
export function scanScript(options?: {
  lang?: string;
  extension?: string;
}): string;
