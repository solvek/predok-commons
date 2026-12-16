import type { Segment } from "./audience.mjs";

export const WIKI_REGIONS: readonly string[];
export const WIKI_CONFESSIONS: readonly string[];
export const WIKI_RECORDS: readonly string[];
export const CONFESSION_NAMES: Readonly<Record<string, string>>;

export interface WikiFacets {
  regions: string[];
  confessions: string[];
  records: string[];
  places: string[];
  see: string[];
  period?: string;
}

export interface WikiDoc {
  /** Path inside the wiki without `.md` and without the closing `index`: `""`, `regions`, `regions/volyn`. */
  slug: string;
  /** Path of the file relative to the wiki root, with `/` separators: `regions/volyn.md`. */
  file: string;
  title: string;
  description: string;
  updated: string;
  status: "draft" | "checked";
  facets: WikiFacets;
  segments: Segment[];
}

export function parseFront(
  file: string,
  text: string,
): Record<string, string | string[]>;
export function slugOfFile(file: string): string;
export function parseWikiFile(file: string, source: string): WikiDoc;

export class Wiki {
  constructor(docs: readonly WikiDoc[]);
  get(slug: string): WikiDoc | undefined;
  fromFile(file: string): WikiDoc | undefined;
  all(): WikiDoc[];
}

export function markdownFiles(root: string, dir?: string): string[];
export function readWiki(root: string): Wiki;
export function linkTarget(
  wiki: Wiki,
  doc: WikiDoc,
  href: string,
): { target: WikiDoc; hash: string | undefined } | undefined;
export function seeAlso(wiki: Wiki, doc: WikiDoc): WikiDoc[];
export function linksOf(wiki: Wiki, doc: WikiDoc): WikiDoc[];
export function backlinks(wiki: Wiki): Map<string, WikiDoc[]>;
export function graphProblems(wiki: Wiki): string[];
