// Where the knowledge base lies in a checkout or an installed copy of this repository: one folder per
// language under `knowledge/` (`uk` is the source the owner edits, the rest are its translations), with the
// same relative paths in every language. Plain ESM, no dependencies.
import { fileURLToPath } from "node:url";

/** The folder `knowledge/` of this repository. */
export const KNOWLEDGE_DIR = fileURLToPath(
  new URL("../knowledge", import.meta.url),
);

/** The languages the knowledge base is written in; the first is the source. */
export const KNOWLEDGE_LANGUAGES = ["uk", "en", "pl"];
