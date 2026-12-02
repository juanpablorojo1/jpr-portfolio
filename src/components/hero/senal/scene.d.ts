import type { Senal } from './signal';

export function bootScene(opts: {
  S: Senal;
  root: HTMLElement;
  after: HTMLElement;
  assetBase?: string;
  /** sitio v2: escena montada por pestaña, sin hero (route-scene.ts) */
  route?: { land: () => number; u0?: number; uMax: number; ext?: boolean; warp?: (du: number) => number; direct?: boolean } | null;
}): { ready: Promise<void>; dispose: () => void };
