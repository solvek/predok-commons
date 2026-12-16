// Who a piece of a page of the knowledge base is for. A page marks it with HTML-comment markers, each alone
// on its line:
//   <!-- human -->…<!-- /human -->    only for people: the page on the site has it, the skill has not
//   <!-- agents -->…<!-- /agents -->  only for agents: the skill has it, the page on the site has not
//   <!-- chat -->…<!-- /chat -->      kept only while the web chat is on, for both
//   <!-- cards -->…<!-- /cards -->    every `###` heading with its text is a card (the help)
//   <!-- awards -->…<!-- /awards -->  kept only while units are awarded for contributions, for both
// Text outside `human` and `agents` is for both. `human` and `agents` do not nest in each other or in
// themselves; `chat`, `cards` and `awards` may stand inside either and around either. Anything else that looks
// like a marker is an error, so a mistake never ships. Plain ESM, no dependencies.

/** The marker names. */
export const MARKERS = ["human", "agents", "chat", "cards", "awards"];

const MARKER_LINE = /^\s*<!--\s*(\/?)\s*([a-z]+)\s*-->\s*$/;

/**
 * Splits a body into segments by its markers: `{ audience: "both" | "human" | "agents", chat, cards, awards,
 * text }`, `text` being whole lines. Throws, naming the file, on a marker that is unknown, unclosed, closed
 * without being opened or nested where it must not be, and on a `<!--` that is not a marker alone on its line.
 */
export function parseSegments(file, body) {
  const segments = [];
  let audience = "both";
  const open = { chat: false, cards: false, awards: false };
  let lines = [];
  const flush = () => {
    if (lines.length > 0)
      segments.push({ audience, ...open, text: lines.join("") });
    lines = [];
  };
  const fail = (line, why) =>
    new Error(`${file}: ${why}: ${line.trim().slice(0, 40)}`);
  for (const line of body.split(/(?<=\n)/u)) {
    if (!line.includes("<!--") && !line.includes("-->")) {
      lines.push(line);
      continue;
    }
    const found = MARKER_LINE.exec(line);
    const name = found?.[2];
    if (found === null || name === undefined || !MARKERS.includes(name))
      throw fail(
        line,
        "unknown marker or a marker that is not alone on its line",
      );
    const closing = found[1] === "/";
    flush();
    if (name === "human" || name === "agents") {
      if (closing) {
        if (audience !== name)
          throw fail(line, "marker closed without being opened");
        audience = "both";
      } else {
        if (audience !== "both")
          throw fail(line, "audience markers do not nest");
        audience = name;
      }
    } else {
      if (open[name] === !closing)
        throw fail(
          line,
          closing ? "marker closed without being opened" : "nested marker",
        );
      open[name] = !closing;
    }
  }
  flush();
  if (audience !== "both")
    throw fail(`<!-- ${audience} -->`, "unclosed marker");
  for (const name of ["chat", "cards", "awards"])
    if (open[name]) throw fail(`<!-- ${name} -->`, "unclosed marker");
  return segments;
}

/**
 * What one audience (`"human"` or `"agents"`) gets, as pieces `{ cards, text }`: the runs of its segments, those
 * inside `cards` markers kept apart from the rest. `awards` runs are dropped unless `awards` is set; `chat` runs
 * are kept unless `chat` is false.
 */
export function viewPieces(segments, audience, options = {}) {
  const { chat = true, awards = false } = options;
  const pieces = [];
  for (const segment of segments) {
    if (segment.audience !== "both" && segment.audience !== audience) continue;
    if (segment.chat && !chat) continue;
    if (segment.awards && !awards) continue;
    const last = pieces.at(-1);
    if (last?.cards === segment.cards) last.text += segment.text;
    else pieces.push({ cards: segment.cards, text: segment.text });
  }
  return pieces;
}

/** The Markdown one audience gets, without markers (`viewPieces` joined). */
export function viewText(segments, audience, options = {}) {
  return viewPieces(segments, audience, options)
    .map((piece) => piece.text)
    .join("");
}
