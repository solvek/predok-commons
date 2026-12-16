export interface ReportKind {
  readonly id: string;
  readonly titles: Readonly<Record<string, string>>;
  /** JSON Schema of the `data` argument. */
  readonly dataSchema: Readonly<Record<string, unknown>>;
  /** The problems of the data as texts; empty when the page can be made. */
  validate(data: unknown): string[];
  /** A short text for a client that cannot show the page. Only for data that passed `validate`. */
  summary(data: unknown, lang?: string): string;
  /** The HTML page; `mode: "app"` ignores the data and waits for it from the host. */
  render(
    data: unknown,
    options?: {
      lang?: string;
      show?: number;
      title?: string;
      date?: string;
      mode?: "standalone" | "app";
    },
  ): string;
}
export const REPORT_KINDS: readonly ReportKind[];
export function reportKind(id: string): ReportKind | undefined;
