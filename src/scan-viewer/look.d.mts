/** What a key does in a scan viewer. */
export type HotkeyAction =
  | "invert"
  | "brighter"
  | "darker"
  | "more-contrast"
  | "less-contrast"
  | "zoom-in"
  | "zoom-out"
  | "turn"
  | "pan-up"
  | "pan-down"
  | "pan-left"
  | "pan-right"
  | "download"
  | "full"
  | "prev-scan"
  | "next-scan"
  | "prev-block"
  | "next-block"
  | "prev-doubt"
  | "next-doubt"
  | "check"
  | "edit"
  | "help";

/** A key press as the browser gives it: `code` is the physical key, `key` what it types. */
export interface KeyPress {
  readonly code: string;
  readonly key: string;
  readonly ctrlKey: boolean;
  readonly shiftKey: boolean;
  readonly altKey: boolean;
  readonly metaKey: boolean;
}

/** The action of a key press, or null (letters by the physical key, so any layout works). */
export function hotkeyAction(e: KeyPress): HotkeyAction | null;

/** How the image of a scan is shown: CSS filters and a turn clockwise by `turns` quarters. */
export interface Look {
  readonly invert: boolean;
  readonly brightness: number;
  readonly contrast: number;
  readonly turns: number;
}

export const PLAIN_LOOK: Look;
export function adjustLook(look: Look, action: string): Look;
export function lookFilter(look: Look): string;
export function readLook(text: string | null | undefined): Look;
export function turnBox(
  box: readonly [number, number, number, number],
  turns: number,
  width: number,
  height: number,
): [number, number, number, number];
export function turnTransform(
  turns: number,
  width: number,
  height: number,
): string;
export function homeView(
  width: number,
  height: number,
  scanWidth: number,
  share: number,
  box: readonly [number, number, number, number] | null,
  keep: number | null,
): { scale: number; tx: number; ty: number };
