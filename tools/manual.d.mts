export function manualChanges(
  manual: ReadonlyMap<string, string>,
  dir: string,
): { write: string[]; remove: string[] };
