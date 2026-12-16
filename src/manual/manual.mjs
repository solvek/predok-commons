// The manual of the predok skill (github.com/solvek/predok, `skills/predok/references/`): the English
// knowledge base as files the skill carries, so the skill reads nothing from predok.ai (skill registries
// refuse a skill that tells the agent to read instructions from an outside site). Each page is the file of
// the wiki, with its YAML block (title, description, `url` of the page for people, updated, facets) and the
// text meant for agents: what is for people only is left out. Links between pages are relative paths between
// the files; links for people (`/e/I1` cards, `/help/…` pages of the site) become absolute addresses of the
// English pages. Each page ends with the pages that lead to it; `catalog.md` lists the pages by region, kind
// of record, confession and place of Predok. Plain ESM, no dependencies.
import { posix } from "node:path";
import { viewText } from "./audience.mjs";
import {
  backlinks,
  CONFESSION_NAMES,
  linkTarget,
  seeAlso,
  WIKI_CONFESSIONS,
  WIKI_RECORDS,
  WIKI_REGIONS,
} from "./wiki.mjs";

/** The site the pages for people are on. */
export const SITE_ORIGIN = "https://predok.ai";

/** The file of the catalog in the manual: pages by facet. */
export const CATALOG_FILE = "catalog.md";

/** The page of a slug inside the manual: the file of the wiki itself, so the tree of the skill is the tree of the knowledge base. */
export function skillFile(doc) {
  return doc.file;
}

/** A relative link from one page of the manual to another. */
function relativeLink(from, to) {
  const rel = posix.relative(posix.dirname(skillFile(from)), skillFile(to));
  return rel === "" ? posix.basename(skillFile(to)) : rel;
}

/**
 * The text a page gives agents (its `agents` view) with its links made right: links to other pages become
 * `url(target)` (with the anchor kept), links that start with `/` become the address of the English page of
 * the site. External links, anchors and links to missing files stay as they are.
 */
function agentArticle(wiki, doc, origin, url) {
  return viewText(doc.segments, "agents")
    .replace(/\]\(([^)\s]+)((?:\s+"[^"]*")?)\)/gu, (whole, href, title) => {
      if (href.startsWith("/") && !href.startsWith("//")) {
        const [path = "", hash] = href.split("#");
        return `](${origin}/en${path}${hash === undefined ? "" : `#${hash}`}${title})`;
      }
      const link = linkTarget(wiki, doc, href);
      if (link === undefined) return whole;
      return `](${url(link.target)}${link.hash === undefined ? "" : `#${link.hash}`}${title})`;
    })
    .trim();
}

/** The section a page belongs to: its nearest index page above it, else the root. */
function parentSlug(wiki, slug) {
  const parts = slug.split("/");
  for (let i = parts.length - 1; i > 0; i -= 1) {
    const above = parts.slice(0, i).join("/");
    if (wiki.get(above) !== undefined) return above;
  }
  return "";
}

/**
 * Slugs of the pages a page links to, in the order of their last link: a section page lists its contents
 * after the prose that mentions pages in passing.
 */
function linkOrder(wiki, doc) {
  const order = [];
  for (const match of viewText(doc.segments, "agents").matchAll(
    /\]\(([^)\s]+)\)/gu,
  )) {
    const link = linkTarget(wiki, doc, match[1] ?? "");
    if (link === undefined) continue;
    const seen = order.indexOf(link.target.slug);
    if (seen !== -1) order.splice(seen, 1);
    order.push(link.target.slug);
  }
  return order;
}

/**
 * Every page below the root as a nested list, each with its address (`link`) and description. Children of a
 * section follow the order of the links in the section page, the rest by slug.
 */
export function sectionTree(wiki, link) {
  const children = new Map();
  for (const doc of wiki.all()) {
    if (doc.slug === "") continue;
    const parent = parentSlug(wiki, doc.slug);
    children.set(parent, [...(children.get(parent) ?? []), doc]);
  }
  const lines = [];
  const walk = (slug, depth) => {
    const parent = wiki.get(slug);
    const order = parent === undefined ? [] : linkOrder(wiki, parent);
    const rank = (doc) => {
      const at = order.indexOf(doc.slug);
      return at === -1 ? Number.MAX_SAFE_INTEGER : at;
    };
    const kids = [...(children.get(slug) ?? [])].sort(
      (a, b) => rank(a) - rank(b) || a.slug.localeCompare(b.slug),
    );
    for (const doc of kids) {
      lines.push(
        `${"  ".repeat(depth)}- [${doc.title}](${link(doc)}) — ${doc.description}`,
      );
      walk(doc.slug, depth + 1);
    }
  };
  walk("", 0);
  return lines.join("\n");
}

/**
 * The root without its `agents` blocks: they tell an agent that reads the site where the Markdown addresses
 * are and to fetch the pages fresh, which is wrong inside the skill; the rules of the skill are its SKILL.md.
 */
function withoutRootRules(doc) {
  if (doc.slug !== "") return doc;
  return {
    ...doc,
    segments: doc.segments.filter((segment) => segment.audience !== "agents"),
  };
}

/** The YAML lines of the facets of a page; `see` as relative paths to the files. */
function facetFront(wiki, doc) {
  const { facets } = doc;
  const list = (key, values) =>
    values.length === 0 ? [] : [`${key}: [${values.join(", ")}]`];
  return [
    ...list("regions", facets.regions),
    ...list("confessions", facets.confessions),
    ...list("records", facets.records),
    ...(facets.period === undefined ? [] : [`period: ${facets.period}`]),
    ...list("places", facets.places),
    ...list(
      "see",
      seeAlso(wiki, doc).map((target) => relativeLink(doc, target)),
    ),
  ];
}

/** The closing list of a page: the pages that link to it or name it in `see`. */
function linkedFrom(doc, from) {
  if (from.length === 0) return "";
  const lines = [...from]
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .map((source) => `- [${source.title}](${relativeLink(doc, source)})`);
  return ["## Linked from", "", ...lines].join("\n");
}

/** One page of the manual: the YAML block, the article, the closing list. */
export function skillPage(wiki, doc, origin, into = backlinks(wiki)) {
  const body = agentArticle(wiki, withoutRootRules(doc), origin, (target) =>
    relativeLink(doc, target),
  );
  const addendum =
    doc.slug === ""
      ? [
          "## Section tree",
          "",
          "Every page of the manual, as files next to this one. The description says when to read the page.",
          "",
          sectionTree(wiki, (target) => relativeLink(doc, target)),
          "",
          `Pages by region, kind of record, confession and place of Predok: [${CATALOG_FILE}](${CATALOG_FILE}).`,
        ].join("\n")
      : linkedFrom(doc, into.get(doc.slug) ?? []);
  return [
    "---",
    `title: ${JSON.stringify(doc.title)}`,
    `description: ${JSON.stringify(doc.description)}`,
    "lang: en",
    `url: ${origin}/en/w/${doc.slug}`,
    `updated: ${doc.updated}`,
    ...facetFront(wiki, doc),
    "---",
    "",
    body,
    ...(addendum === "" ? [] : ["", addendum]),
    "",
  ].join("\n");
}

/** A line of the catalog: the link to a page, the years it is about and its places. */
function catalogLine(doc) {
  const codes = [doc.facets.period ?? "", doc.facets.places.join(", ")].filter(
    (part) => part !== "",
  );
  return `- [${doc.title}](${skillFile(doc)})${codes.length === 0 ? "" : ` — ${codes.join("; ")}`}`;
}

/** The pages of one code, the page of the code itself first. */
function group(heading, own, pages) {
  const rest = pages.filter((doc) => doc.slug !== own?.slug);
  if (own === undefined && rest.length === 0) return [];
  return [
    `### ${heading}`,
    "",
    ...(own === undefined ? [] : [catalogLine(own)]),
    ...rest.map(catalogLine),
    "",
  ];
}

/**
 * The catalog of the manual: for every region, kind of record and confession the pages that are about it,
 * and the places of Predok each guide is about. A page without a code applies everywhere and is found
 * through the section tree of `index.md`.
 */
export function skillCatalog(wiki) {
  const pages = wiki.all().filter((doc) => doc.slug !== "");
  const byRegion = WIKI_REGIONS.flatMap((code) =>
    group(
      `\`${code}\``,
      wiki.get(`regions/${code}`),
      pages.filter((doc) => doc.facets.regions.includes(code)),
    ),
  );
  const byRecord = WIKI_RECORDS.flatMap((code) =>
    group(
      `\`${code}\``,
      wiki.get(`sources/${code}`),
      pages.filter((doc) => doc.facets.records.includes(code)),
    ),
  );
  const byConfession = WIKI_CONFESSIONS.flatMap((code) =>
    group(
      `\`${code}\` (${CONFESSION_NAMES[code]})`,
      undefined,
      pages.filter((doc) => doc.facets.confessions.includes(code)),
    ),
  );
  const places = pages
    .flatMap((doc) => doc.facets.places.map((id) => ({ id, doc })))
    .sort((a, b) => a.id.localeCompare(b.id))
    .map(({ id, doc }) => `- ${id} → [${doc.title}](${skillFile(doc)})`);
  return [
    "---",
    'title: "Catalog of the manual"',
    'description: "The pages of the manual by region, kind of record, confession and place of Predok."',
    "lang: en",
    "---",
    "",
    "# Catalog of the manual",
    "",
    "Pick the region, the kind of record or the confession of the question and read the pages listed under it; a page under two of them (a region and a kind of record) is where they meet. The headings are the codes of the YAML block of each page (`regions`, `records`, `confessions`); after a page come the years it is about (`period`) and the public ids of the places of Predok it is a guide to (`places`). Pages about method, tools and online resources apply everywhere and have no codes: find them in the section tree of [index.md](index.md).",
    "",
    "## By region",
    "",
    ...byRegion,
    "## By kind of record",
    "",
    ...byRecord,
    "## By confession",
    "",
    ...byConfession,
    "## Places of Predok",
    "",
    "Public ids of places of Predok and the guide to each.",
    "",
    ...places,
    "",
  ].join("\n");
}

/** Every page of the wiki as the skill carries it, and the catalog: path inside the manual → text. */
export function skillManual(wiki, origin = SITE_ORIGIN) {
  const files = new Map();
  const into = backlinks(wiki);
  for (const doc of wiki.all())
    files.set(skillFile(doc), skillPage(wiki, doc, origin, into));
  files.set(CATALOG_FILE, skillCatalog(wiki));
  return files;
}

/**
 * Links of a page of the manual that send an agent to read Markdown or text on the site (`origin/…/x.md`,
 * `origin/llms.txt`) instead of a file of the skill. The manual must have none.
 */
export function siteMarkdownLinks(text, origin = SITE_ORIGIN) {
  return [...text.matchAll(/\]\((https?:\/\/[^)\s]+)\)/gu)]
    .map((match) => match[1] ?? "")
    .filter(
      (link) =>
        link.startsWith(`${origin}/`) && /\.(?:md|txt)(?:#.*)?$/u.test(link),
    );
}
