# predok-commons

What the Predok projects share, in the open. Two parts with different rhythms:

| Part             | What                                                                                                                                                                                                                       | How consumers take it                                                                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/`, `tools/` | The code library: small plain-ESM modules (no dependencies, Node 20) and the tool that copies them. See [`src/README.md`](src/README.md).                                                                                  | At a version tag: `github:solvek/predok-commons#vX.Y.Z` as a dependency, or copies pulled by `tools/copy.mjs` and a manifest.                      |
| `knowledge/`     | The knowledge base of Ukrainian genealogy (the manual for people and agents): `knowledge/uk` is the source, `knowledge/en` its translation, same paths in both. Rules: [`knowledge/uk/README.md`](knowledge/uk/README.md). | With the package, at a tag: `KNOWLEDGE_DIR` of `@predok/commons/knowledge.mjs`. An article reaches a consumer when the consumer takes the new tag. |

Used by [Predok](https://predok.ai) (the site and the database), the Predok skill plugin
([`solvek/predok`](https://github.com/solvek/predok)) and Imennyk
([`solvek/imennyk`](https://github.com/solvek/imennyk)).

## One version for all Predok projects

The Predok projects carry one version number, and this repository holds it: the `version` of `package.json`
and its tag `v<version>`. The components are this repository, the Predok site with its MCP server, the Predok skill
plugin and Imennyk.

- **A component that is not updated keeps the version it was last released with.** Versions of the components
  differ until each is updated again.
- **A component takes the current version here when it is updated**, if that version is greater than its own.
  If the component was already released with the current version, raise the version here first (push a commit that
  raises `version` in `package.json`; the Release workflow tags it), then take it. So two different releases of one
  component never share a number.
- **This repository is a component too:** every change consumers should take raises the version and gets a new tag.
  Nobody does it by hand: after a green CI run on `main`, the Release workflow (`tools/release.sh`) raises the last
  part and tags the commit when `knowledge/`, `src/` or `tools/` changed since the newest tag, and tags a version
  raised by hand as it is. The site, Imennyk and the plugin take the newest tag by an hourly workflow.
- **What counts as an update:** for the site, a deploy of new code (commits and loads of data alone do not count);
  for the plugin and for Imennyk, a new release; for this repository, a new tag.
- **Which part to raise:** the last one by default (0.8.1 → 0.8.2). The middle one (0.9.0) and the first one (1.0.0)
  only when the owner confirms it.
- The version a component takes is its own number; it does not oblige the component to take the code of that tag.
  Tags are never moved.

## Use as a dependency

```json
{ "dependencies": { "@predok/commons": "github:solvek/predok-commons#v0.1.0" } }
```

```js
import { esc } from "@predok/commons/html.mjs";
```

## Copy files into a repository without an install step

```bash
node tools/copy.mjs --manifest commons.json [--source <checkout of this repo>] [--check]
```

The manifest lists what goes where (see the header of `tools/copy.mjs`); `--check` fails when the copy differs.
The source can be any checkout laid out the same way, so a private repository can be a source too.

## The manual of the Predok skill

```bash
node tools/manual.mjs --out <skills/predok/references> [--check]
```

Writes the English knowledge base (`knowledge/en/`) as the manual the skill carries: one file per page with its
YAML block, links between pages as relative paths, no text for people only, a closing «Linked from» list and
`catalog.md` (pages by region, kind of record, confession and place). `--check` fails when the folder differs.
The code is `src/manual/`; the rules of the pages are in `knowledge/uk/README.md`.

## Development

```bash
pnpm install && pnpm typecheck && pnpm lint && pnpm test
```

Licence: MIT.
