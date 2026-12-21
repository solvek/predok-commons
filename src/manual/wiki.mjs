// The knowledge base read as a graph. Every page is a Markdown file with a small front matter, a node named
// by its slug (`regions/volyn`; `index.md` is the root, `<dir>/index.md` is `<dir>`). Front matter keys:
// `title`, `description`, `updated`, `status`, and the optional facets `regions`, `confessions`, `records`,
// `period`, `places` and `see` (the rules are in `knowledge/uk/README.md`). The codes are the same in every
// language. A region code is the slug of a page under `regions/`, a record code that of a page under
// `sources/`. Plain ESM, no dependencies: the front matter is the flat subset of YAML the pages use (scalars,
// quoted or not, and `[a, b]` lists).
import { readdirSync, readFileSync } from "node:fs";
import { join, posix } from "node:path";
import { parseSegments, viewText } from "./audience.mjs";

/** Regions of Ukraine; each is the slug of a page `regions/<code>`. */
export const WIKI_REGIONS = [
  "volyn",
  "galicia",
  "bukovyna",
  "zakarpattia",
  "bessarabia",
  "center-south",
];

/** Confessions that kept registers. */
export const WIKI_CONFESSIONS = [
  "orthodox",
  "greek-catholic",
  "roman-catholic",
  "protestant",
  "jewish",
];

/** Kinds of records; each is the slug of a page `sources/<code>`. */
export const WIKI_RECORDS = [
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

/** English names of the confessions, for the catalog. */
export const CONFESSION_NAMES = {
  orthodox: "Orthodox",
  "greek-catholic": "Greek Catholic",
  "roman-catholic": "Roman Catholic",
  protestant: "Protestant: Lutheran, Reformed",
  jewish: "Jewish",
};

const SCALARS = [
  "title",
  "description",
  "created",
  "updated",
  "status",
  "period",
];
const LISTS = {
  regions: WIKI_REGIONS,
  confessions: WIKI_CONFESSIONS,
  records: WIKI_RECORDS,
  places: undefined,
  see: undefined,
};

function scalar(raw) {
  const text = raw.trim();
  if (text.startsWith('"')) return JSON.parse(text);
  if (text.startsWith("'") && text.endsWith("'") && text.length >= 2)
    return text.slice(1, -1).replaceAll("''", "'");
  return text;
}

/** The front matter of a page as `{ key: string | string[] }`; throws, naming the file, on anything else. */
export function parseFront(file, text) {
  const front = {};
  for (const line of text.split(/\r?\n/u)) {
    if (line.trim() === "") continue;
    const match = /^([a-z]+):\s*(.*)$/u.exec(line);
    if (match === null)
      throw new Error(`${file}: bad front matter line: ${line}`);
    const [, key = "", value = ""] = match;
    if (key in front)
      throw new Error(`${file}: repeated front matter key ${key}`);
    if (SCALARS.includes(key)) {
      front[key] = scalar(value);
    } else if (key in LISTS) {
      const inner = /^\[(.*)\]$/u.exec(value.trim());
      if (inner === null) throw new Error(`${file}: ${key} must be a [list]`);
      const items = (inner[1] ?? "")
        .split(",")
        .map((item) => scalar(item))
        .filter((item) => item !== "");
      if (new Set(items).size !== items.length)
        throw new Error(`${file}: ${key} repeats a value`);
      const allowed = LISTS[key];
      for (const item of items) {
        if (allowed !== undefined && !allowed.includes(item))
          throw new Error(`${file}: ${key} has an unknown code "${item}"`);
        if (key === "places" && !/^P\d+$/u.test(item))
          throw new Error(`${file}: places has "${item}", not a public id Pn`);
      }
      front[key] = items;
    } else {
      throw new Error(`${file}: unknown front matter key ${key}`);
    }
  }
  for (const key of ["title", "description", "updated", "status"])
    if (typeof front[key] !== "string" || front[key] === "")
      throw new Error(`${file}: front matter has no ${key}`);
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(front.updated))
    throw new Error(`${file}: updated is not YYYY-MM-DD`);
  if (front.created !== undefined) {
    if (!/^\d{4}-\d{2}-\d{2}$/u.test(front.created))
      throw new Error(`${file}: created is not YYYY-MM-DD`);
    if (front.created > front.updated)
      throw new Error(`${file}: created is later than updated`);
  }
  if (!["draft", "checked"].includes(front.status))
    throw new Error(`${file}: status is neither draft nor checked`);
  if (front.period !== undefined) {
    const found = /^(\d{4})-(\d{4})$/u.exec(front.period);
    if (found === null || Number(found[1]) > Number(found[2]))
      throw new Error(`${file}: period is not a range of years`);
  }
  return front;
}

/** The slug of a file path: `index.md` is the root, `<dir>/index.md` is `<dir>`. */
export function slugOfFile(file) {
  const bare = file.replace(/\.md$/u, "");
  if (bare === "index") return "";
  return bare.endsWith("/index") ? bare.slice(0, -"/index".length) : bare;
}

/**
 * One page: `{ slug, file, title, description, updated, status, facets, segments }`; `segments` is the body
 * split by its audience markers (`audience.mjs`). The blocks about units for contributions are left out unless
 * `options.awards` is set (the site keeps them while units are awarded).
 */
export function parseWikiFile(file, source, options = {}) {
  const { awards = false } = options;
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/u.exec(source);
  if (match === null) throw new Error(`${file}: no frontmatter`);
  const front = parseFront(file, match[1] ?? "");
  const segments = parseSegments(file, match[2] ?? "").filter(
    (segment) => awards || !segment.awards,
  );
  return {
    slug: slugOfFile(file),
    file,
    title: front.title,
    description: front.description,
    ...(front.created === undefined ? {} : { created: front.created }),
    updated: front.updated,
    status: front.status,
    facets: {
      regions: front.regions ?? [],
      confessions: front.confessions ?? [],
      records: front.records ?? [],
      places: front.places ?? [],
      see: front.see ?? [],
      ...(front.period === undefined ? {} : { period: front.period }),
    },
    segments,
  };
}

/** The pages of a language: by slug and by file. */
export class Wiki {
  #bySlug = new Map();
  #byFile = new Map();

  constructor(docs) {
    for (const doc of docs) {
      if (this.#bySlug.has(doc.slug))
        throw new Error(`${doc.file}: duplicate slug "${doc.slug}"`);
      this.#bySlug.set(doc.slug, doc);
      this.#byFile.set(doc.file, doc);
    }
  }

  get(slug) {
    return this.#bySlug.get(slug);
  }

  fromFile(file) {
    return this.#byFile.get(file);
  }

  /** All pages, the root first, then by slug. */
  all() {
    return [...this.#bySlug.values()].sort((a, b) =>
      a.slug.localeCompare(b.slug),
    );
  }

  /** Pages above a page, the root first: the section index pages on its path. */
  parents(slug) {
    const parts = slug === "" ? [] : slug.split("/");
    const found = [];
    for (let i = 0; i < parts.length; i += 1) {
      const doc = this.#bySlug.get(parts.slice(0, i).join("/"));
      if (doc !== undefined) found.push(doc);
    }
    return found;
  }
}

/** The paths of the `.md` files under `root` (the rules file `README.md` is not a page), with `/` separators. */
export function markdownFiles(root, dir = "") {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap(
    (entry) => {
      const rel = dir === "" ? entry.name : posix.join(dir, entry.name);
      if (entry.isDirectory()) return markdownFiles(root, rel);
      return entry.name.endsWith(".md") && rel !== "README.md" ? [rel] : [];
    },
  );
}

/** Reads every page under `root`, e.g. `<KNOWLEDGE_DIR>/en`. */
export function readWiki(root) {
  return new Wiki(
    markdownFiles(root).map((file) =>
      parseWikiFile(file, readFileSync(join(root, file), "utf8")),
    ),
  );
}

/** The page a relative link of a page leads to, with its anchor, or undefined when it is not one. */
export function linkTarget(wiki, doc, href) {
  if (/^[a-z][a-z0-9+.-]*:/iu.test(href) || href.startsWith("#"))
    return undefined;
  const [file = "", hash] = href.split("#");
  if (!file.endsWith(".md")) return undefined;
  const target = wiki.fromFile(
    posix.normalize(posix.join(posix.dirname(doc.file), file)),
  );
  return target === undefined ? undefined : { target, hash };
}

/** The pages `see` names (a page without facets, such as a help page, names none), in its order; unknown slugs are left out (`graphProblems` names them). */
export function seeAlso(wiki, doc) {
  return (doc.facets?.see ?? []).flatMap((slug) => {
    const target = wiki.get(slug);
    return target === undefined ? [] : [target];
  });
}

/** The pages the text of a page links to (its `agents` view), each once, without itself. */
export function linksOf(wiki, doc) {
  const found = new Map();
  for (const match of viewText(doc.segments, "agents").matchAll(
    /\]\(([^)\s]+)\)/gu,
  )) {
    const hit = linkTarget(wiki, doc, match[1] ?? "");
    if (hit !== undefined && hit.target.slug !== doc.slug)
      found.set(hit.target.slug, hit.target);
  }
  return [...found.values()];
}

/**
 * For every page, the pages that lead to it by a link of the text or by `see`, by slug. The root is left out
 * as a source: it links every page.
 */
export function backlinks(wiki) {
  const into = new Map();
  for (const doc of wiki.all()) {
    if (doc.slug === "") continue;
    for (const target of [...linksOf(wiki, doc), ...seeAlso(wiki, doc)]) {
      if (target.slug === doc.slug) continue;
      const from = into.get(target.slug) ?? new Map();
      from.set(doc.slug, doc);
      into.set(target.slug, from);
    }
  }
  return new Map([...into].map(([slug, from]) => [slug, [...from.values()]]));
}

/** What a page has to have for the facets to hold; an empty list when the wiki is sound. */
export function graphProblems(wiki) {
  const problems = [];
  for (const code of WIKI_REGIONS)
    if (wiki.get(`regions/${code}`) === undefined)
      problems.push(`no page regions/${code}`);
  for (const code of WIKI_RECORDS)
    if (wiki.get(`sources/${code}`) === undefined)
      problems.push(`no page sources/${code}`);
  for (const doc of wiki.all())
    for (const slug of doc.facets?.see ?? []) {
      if (slug === doc.slug)
        problems.push(`${doc.file}: see names the page itself`);
      else if (wiki.get(slug) === undefined)
        problems.push(`${doc.file}: see names no page "${slug}"`);
    }
  return problems;
}
