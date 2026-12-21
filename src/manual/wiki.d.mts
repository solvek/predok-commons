import type { Segment } from "./audience.mjs";

// The codes are listed as literal types so that a consumer can derive a union from them; a test keeps this file
// and wiki.mjs in step.
export const WIKI_REGIONS: readonly [
  "volyn",
  "galicia",
  "bukovyna",
  "zakarpattia",
  "bessarabia",
  "center-south",
];
export const WIKI_CONFESSIONS: readonly [
  "orthodox",
  "greek-catholic",
  "roman-catholic",
  "protestant",
  "jewish",
];
export const WIKI_RECORDS: readonly [
  "metric-books",
  "confession-lists",
  "revision-lists",
  "censuses",
  "civil-registration",
  "clergy-registers",
  "military",
  "property-court",
  "periodicals-schematisms",
  "other-documents",
];
export const CONFESSION_NAMES: Readonly<
  Record<(typeof WIKI_CONFESSIONS)[number], string>
>;

export interface WikiFacets {
  regions: string[];
  confessions: string[];
  records: string[];
  places: string[];
  see: string[];
  period?: string;
}

/** What the graph needs of any page of a site: the help has pages too, without facets. */
export interface PageDoc {
  slug: string;
  file: string;
  segments: Segment[];
  facets?: WikiFacets | undefined;
}

export interface WikiDoc extends PageDoc {
  /** Path inside the wiki without `.md` and without the closing `index`: `""`, `regions`, `regions/volyn`. */
  slug: string;
  /** Path of the file relative to the wiki root, with `/` separators: `regions/volyn.md`. */
  file: string;
  title: string;
  description: string;
  /** `YYYY-MM-DD`, the day the page first came out; absent in a page that has no such date. */
  created?: string;
  updated: string;
  status: "draft" | "checked";
  facets: WikiFacets;
}

export function parseFront(
  file: string,
  text: string,
): Record<string, string | string[]>;
export function slugOfFile(file: string): string;
export interface ParseWikiOptions {
  /** Keep the `awards` runs; default false. */
  awards?: boolean;
}
export function parseWikiFile(
  file: string,
  source: string,
  options?: ParseWikiOptions,
): WikiDoc;

export class Wiki<D extends PageDoc = WikiDoc> {
  constructor(docs: readonly D[]);
  get(slug: string): D | undefined;
  fromFile(file: string): D | undefined;
  all(): D[];
  /** Pages above a page, the root first: the section index pages on its path. */
  parents(slug: string): D[];
}

export function markdownFiles(root: string, dir?: string): string[];
export function readWiki(root: string): Wiki;
export function linkTarget<D extends PageDoc>(
  wiki: Wiki<D>,
  doc: PageDoc,
  href: string,
): { target: D; hash: string | undefined } | undefined;
export function seeAlso<D extends PageDoc>(wiki: Wiki<D>, doc: PageDoc): D[];
export function linksOf<D extends PageDoc>(wiki: Wiki<D>, doc: PageDoc): D[];
export function backlinks<D extends PageDoc>(wiki: Wiki<D>): Map<string, D[]>;
export function graphProblems(wiki: Wiki<PageDoc>): string[];
