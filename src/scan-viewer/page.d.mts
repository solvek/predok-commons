import type { ScanSheet } from "./sheet.mjs";
/** The body of the read-only viewer for a sheet; throws when the sheet does not pass `checkSheet`. */
export function scanBody(
  sheet: ScanSheet,
  options?: { lang?: string; address?: boolean },
): string;
/** A whole HTML page of the read-only viewer, with its style and script inside. */
export function renderScanPage(
  sheet: ScanSheet,
  options?: { lang?: string; address?: boolean; title?: string },
): string;
/** The style a page needs around `scanBody` in a frame of its own. */
export const SCAN_PAGE_STYLE: string;
