export type Audience = "human" | "agents";

export interface Segment {
  audience: "both" | Audience;
  chat: boolean;
  cards: boolean;
  awards: boolean;
  text: string;
}

export interface ViewOptions {
  /** Keep the `chat` runs; default true. */
  chat?: boolean;
  /** Keep the `awards` runs; default false. */
  awards?: boolean;
}

/** A run of a view: plain Markdown, or the Markdown inside a pair of `cards` markers. */
export interface Piece {
  cards: boolean;
  text: string;
}

export const MARKERS: readonly ["human", "agents", "chat", "cards", "awards"];
export function parseSegments(file: string, body: string): Segment[];
export function viewPieces(
  segments: readonly Segment[],
  audience: Audience,
  options?: ViewOptions,
): Piece[];
export function viewText(
  segments: readonly Segment[],
  audience: Audience,
  options?: ViewOptions,
): string;
