# Instructions for agents

- Work and commit directly on `main`; do not create branches or pull requests unless the owner asks.
- Before every commit: `pnpm typecheck`, `pnpm lint`, `pnpm test` pass.
- **New code comes with good tests.** Every new module or change of behaviour in `src/` and `tools/` gets tests in `test/` in the same commit: each exported function, its edge cases and refusals, and for a browser script its behaviour in a DOM (not only that it parses). Code moved here from another repository brings its tests with it. Older modules without tests are covered when the owner asks.
- **What belongs here.** Code that is the same thing in two or more of the Predok projects and moves without a
  change of behaviour (`src/`, plain ESM, no dependencies, Node 20, a `.d.mts` next to each module), the copy tool
  (`tools/`), and the open knowledge base (`knowledge/`).
- **What never goes here.** Secrets, keys, tokens, `.env`; personal data of living people; real data of the
  database (tests and samples use fictional people); private notes, internal paths and hostnames, private
  instructions of the owner; anything whose public release the owner has not accepted. When in doubt, leave it in the
  private repository and say so.
- **Releases.** Consumers pin a tag, and nobody tags by hand (owner's decision, 2026-12-19): after a green CI run on
  `main`, the Release workflow (`.github/workflows/release.yml`, `tools/release.sh`) raises the last part of
  `version` in a commit of its own and tags it `v<version>` when `knowledge/`, `src/` or `tools/` changed since the
  newest tag; a `version` raised by hand above the newest tag (the middle or first part, owner only) is tagged as it
  is. The site, Imennyk and the plugin take the newest tag by an hourly workflow of their own. Tags are never moved.
- **One version for all Predok projects.** The `version` here is the version of every Predok component (this
  repository, the site with its MCP server, the plugin, Imennyk). Follow the rules in `README.md`, «One version for
  all Predok projects»: an updated component takes the current version if it is greater than its own, otherwise the
  version here is raised first; the last part by default, the middle or first part only with the owner's
  confirmation.
- Code, identifiers, comments and commit messages are in English. The knowledge base keeps its own languages.
- **Knowledge base** (`knowledge/`): the owner edits `knowledge/uk/`; whoever changes a Ukrainian page writes its translations in `knowledge/en/` and `knowledge/pl/` (Polish since 2026-12-19) in the same commit, at the same relative path, with the same front matter keys (a test requires the same pages in every language). The rules of writing are in `knowledge/uk/README.md`. Prettier does not touch `knowledge/`. A changed article reaches the site and the skill only with a new tag, so tag after an edit that should be published.
- **The manual of the skill** is built from `knowledge/en/` by `tools/manual.mjs` (`src/manual/`); the plugin `solvek/predok` runs it at a pinned tag. A page whose front matter or markers the reader refuses stops the build there, so run `pnpm test` after editing an article.
- The copy tool stays general: it must not name any consumer.
