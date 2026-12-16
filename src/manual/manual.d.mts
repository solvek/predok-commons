import type { Wiki, WikiDoc } from "./wiki.mjs";

export const SITE_ORIGIN: string;
export const CATALOG_FILE: string;
export function skillFile(doc: WikiDoc): string;
export function sectionTree(wiki: Wiki, link: (doc: WikiDoc) => string): string;
export function skillPage(
  wiki: Wiki,
  doc: WikiDoc,
  origin: string,
  into?: ReadonlyMap<string, readonly WikiDoc[]>,
): string;
export function skillCatalog(wiki: Wiki): string;
export function skillManual(wiki: Wiki, origin?: string): Map<string, string>;
export function siteMarkdownLinks(text: string, origin?: string): string[];
