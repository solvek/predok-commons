# Instructions for agents

- Work and commit directly on `main`; do not create branches or pull requests unless the owner asks.
- Before every commit: `pnpm typecheck`, `pnpm lint`, `pnpm test` pass.
- **What belongs here.** Code that is the same thing in two or more of the Predok projects and moves without a
  change of behaviour (`src/`, plain ESM, no dependencies, Node 20, a `.d.mts` next to each module), the copy tool
  (`tools/`), and the open knowledge base (`knowledge/`).
- **What never goes here.** Secrets, keys, tokens, `.env`; personal data of living people; real data of the
  database (tests and samples use fictional people); private notes, internal paths and hostnames, private
  instructions of the owner; anything whose public release the owner has not accepted. When in doubt, leave it in the
  private repository and say so.
- **Releases.** Consumers pin a tag. After a change that consumers should take, bump `version` in `package.json`
  and tag the commit `v<version>` (`git tag v0.2.0 && git push origin v0.2.0`). Tags are never moved.
- Code, identifiers, comments and commit messages are in English. The knowledge base keeps its own languages.
- The copy tool stays general: it must not name any consumer.
