# predok-commons

What the Predok projects share, in the open. Two parts with different rhythms:

| Part             | What                                                                                                                                                                                                                       | How consumers take it                                                                                                                              |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/`, `tools/` | The code library: small plain-ESM modules (no dependencies, Node 20) and the tool that copies them. See [`src/README.md`](src/README.md).                                                                                  | At a version tag: `github:solvek/predok-commons#vX.Y.Z` as a dependency, or copies pulled by `tools/copy.mjs` and a manifest.                      |
| `knowledge/`     | The knowledge base of Ukrainian genealogy (the manual for people and agents): `knowledge/uk` is the source, `knowledge/en` its translation, same paths in both. Rules: [`knowledge/uk/README.md`](knowledge/uk/README.md). | With the package, at a tag: `KNOWLEDGE_DIR` of `@predok/commons/knowledge.mjs`. An article reaches a consumer when the consumer takes the new tag. |

Used by [Predok](https://predok.ai) (the site and the database), the Predok skill plugin
([`solvek/predok`](https://github.com/solvek/predok)) and Imennyk
([`solvek/imennyk`](https://github.com/solvek/imennyk)).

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
