export interface Manifest {
  types: boolean;
  readme: string | undefined;
  copy: { from: string; to: string }[];
}
export interface WantedCopy {
  files: Map<string, Buffer>;
  owned: string[];
}
export function parseManifest(json: string): Manifest;
export function wantedCopy(sourceDir: string, manifest: Manifest): WantedCopy;
export function copyDifferences(destDir: string, wanted: WantedCopy): string[];
export function writeCopy(destDir: string, wanted: WantedCopy): string[];
