export const SHEET_VERSION: 1;
/** A folder relative to the page: no scheme, no leading slash, no «..», ends with «/». */
export function isRelative(value: unknown): boolean;

export type SegmentKind = "record" | "line" | "word";

export interface SheetLink {
  readonly ref: string;
  readonly url?: string;
}
export interface SheetPerson extends SheetLink {
  readonly name: string;
  readonly role?: string;
}
export interface SheetLabelled extends SheetLink {
  readonly label: string;
}

export interface SheetSegment {
  readonly id: string | number;
  readonly kind: SegmentKind;
  readonly parent?: string | number | null;
  /** `[x, y, x, y, …]` in fractions 0–1 of the image. */
  readonly polygon: readonly number[];
  readonly text?: string;
  readonly people?: readonly SheetPerson[];
  readonly events?: readonly SheetLabelled[];
  readonly ties?: readonly SheetLabelled[];
}

/** One cited page of an archival file with its markup (see the head of sheet.mjs). */
export interface ScanSheet {
  readonly version: 1;
  readonly title?: string;
  readonly frame?: number;
  readonly page?: string | null;
  readonly source?: {
    readonly ref?: string;
    readonly title?: string;
    readonly url?: string;
  };
  readonly citation?: { readonly ref?: string; readonly url?: string };
  readonly original?: string;
  readonly image: {
    readonly width: number;
    readonly height: number;
    readonly md5?: string;
    readonly src?: string;
    readonly familysearch?: string;
    /** Deep-zoom tiles in a folder next to the page: `base` such as "tiles/", holding `<level>/<c>_<r>.jpg`. */
    readonly tiles?: { readonly base: string; readonly level: number };
  };
  readonly segments: readonly SheetSegment[];
  readonly focus?: string | number | null;
}

export interface SheetBlock {
  readonly segment: SheetSegment;
  readonly words: SheetSegment[];
  readonly people: SheetPerson[];
  readonly events: SheetLabelled[];
  readonly ties: SheetLabelled[];
  readonly children: SheetBlock[];
}

/** The problems of a sheet as short texts; empty when it can be shown. */
export function checkSheet(sheet: unknown): string[];
/** The blocks of the panel in reading order: a record with its lines; words go to their line. */
export function sheetBlocks(sheet: ScanSheet): SheetBlock[];
