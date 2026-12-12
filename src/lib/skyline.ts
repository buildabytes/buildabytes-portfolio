/**
 * The Atlanta skyline, described as columns of square blocks, plus the
 * small pure helpers that turn a scroll progress value (0 to 1) into
 * what the scene should look like. No drawing happens here.
 */

export type BuildingId =
  | 'capitol'
  | 'georgiaPacific'
  | 'westin'
  | 'peachtree191'
  | 'bankOfAmerica'
  | 'truist'
  | 'oneAtlantic'
  | 'filler';

type Building = Readonly<{
  id: BuildingId;
  /** Leftmost column */
  col: number;
  /** Height of each column, in blocks, left to right */
  heights: ReadonlyArray<number>;
}>;

/**
 * Left to right, as seen in a stylized downtown-to-midtown line-up.
 * Each silhouette keeps the feature the real building is known for:
 * the Capitol's dome, Georgia-Pacific's staircase side, the Westin's
 * plain cylinder, 191 Peachtree's twin crowns, Bank of America Plaza's
 * stepped pyramid and spire, Truist Plaza's tiers and One Atlantic
 * Center's pointed copper roof.
 */
export const BUILDINGS: ReadonlyArray<Building> = [
  { id: 'filler', col: 0, heights: [5, 5] },
  { id: 'capitol', col: 2, heights: [4, 4, 6, 8, 8, 6, 4, 4] },
  { id: 'filler', col: 10, heights: [9] },
  { id: 'georgiaPacific', col: 11, heights: [16, 16, 18, 18, 20, 20] },
  { id: 'filler', col: 17, heights: [12] },
  { id: 'westin', col: 18, heights: [27, 28, 28, 27] },
  { id: 'filler', col: 22, heights: [14] },
  { id: 'peachtree191', col: 23, heights: [23, 26, 23, 23, 26, 23] },
  { id: 'filler', col: 29, heights: [15] },
  { id: 'bankOfAmerica', col: 30, heights: [27, 27, 29, 31, 35, 31, 29, 27, 27] },
  { id: 'filler', col: 39, heights: [12] },
  { id: 'truist', col: 40, heights: [20, 22, 24, 24, 22, 20] },
  { id: 'filler', col: 46, heights: [10] },
  { id: 'oneAtlantic', col: 47, heights: [19, 21, 24, 21, 19] },
];

/** Width of the skyline in blocks. */
export const SKYLINE_COLS = 52;
/** Tallest column in blocks, not counting the spire. */
export const SKYLINE_ROWS = 35;
/** Thin spires drawn above a column: [column, height in blocks]. */
export const SPIRES: ReadonlyArray<Readonly<{ col: number; base: number; height: number }>> = [
  { col: 34, base: 35, height: 6 },
  { col: 49, base: 24, height: 3 },
  { col: 5.5, base: 8, height: 2 },
];

export type Accent = 'none' | 'gold' | 'copper' | 'cursor';

export type Block = Readonly<{
  col: number;
  row: number;
  building: BuildingId;
  accent: Accent;
  /** Whether this block shows a lit window once the lights come on */
  lit: boolean;
}>;

function accentFor(id: BuildingId, row: number, isTop: boolean, isTallest: boolean): Accent {
  if (id === 'bankOfAmerica' && isTop && isTallest) return 'cursor';
  if (id === 'capitol' && row >= 4) return 'gold';
  if (id === 'oneAtlantic' && row >= 19) return 'copper';
  return 'none';
}

/**
 * Every block in the skyline, ordered bottom row first so the city
 * rises evenly when blocks are placed in order.
 */
export function buildBlocks(buildings: ReadonlyArray<Building> = BUILDINGS): Block[] {
  const blocks: Block[] = [];
  for (const building of buildings) {
    const tallest = Math.max(...building.heights);
    building.heights.forEach((height, offset) => {
      const col = building.col + offset;
      for (let row = 0; row < height; row++) {
        const accent = accentFor(building.id, row, row === height - 1, height === tallest);
        blocks.push({
          col,
          row,
          building: building.id,
          accent,
          lit: accent === 'none' && row > 1 && scatter(col, row) % 6 === 0,
        });
      }
    });
  }
  return blocks.sort((a, b) => a.row - b.row || a.col - b.col);
}

/** A stable, scattered number for a grid cell, so lit windows don't line up in stripes. */
export function scatter(col: number, row: number): number {
  const mixed = Math.imul(col + 1, 73856093) ^ Math.imul(row + 1, 19349663);
  return (mixed >>> 0) % 97;
}

export function clamp01(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

export function easeOut(t: number): number {
  return 1 - (1 - t) ** 3;
}

export type Rgb = readonly [number, number, number];

export function mixRgb(from: Rgb, to: Rgb, t: number): string {
  const k = clamp01(t);
  const channel = (i: 0 | 1 | 2) => Math.round(from[i] + (to[i] - from[i]) * k);
  return `rgb(${channel(0)},${channel(1)},${channel(2)})`;
}

/**
 * The three stages of the scene, each as a 0 to 1 amount:
 * blocks are placed first, then dusk colors the scene, then windows light.
 */
export function phases(progress: number): { build: number; dusk: number; lights: number } {
  const p = clamp01(progress);
  return {
    build: clamp01(p / 0.55),
    dusk: clamp01((p - 0.55) / 0.25),
    lights: clamp01((p - 0.8) / 0.18),
  };
}

/** How far block `index` of `total` has dropped in (0 = not yet, 1 = landed) and its opacity. */
export function blockState(
  index: number,
  total: number,
  progress: number,
): { landed: number; opacity: number } {
  const start = 0.02 + 0.48 * (index / Math.max(total, 1));
  return {
    landed: easeOut(clamp01((progress - start) / 0.07)),
    opacity: clamp01((progress - start) / 0.02),
  };
}

/**
 * Combines the short build that plays on load with the visitor's scroll.
 * The page arrives with the city partly built; scrolling finishes it.
 */
export function sceneProgress(intro: number, scroll: number): number {
  return clamp01(0.35 * clamp01(intro) + 0.65 * clamp01(scroll));
}

export type SceneLayout = Readonly<{
  /** Size of one block in pixels */
  unit: number;
  /** Left edge of column 0 */
  originX: number;
  /** Y of the ground line the blocks sit on */
  baseY: number;
}>;

/** Fits the skyline into a canvas: full width on phones, at most ~60% of the height on wide screens. */
export function sceneLayout(width: number, height: number): SceneLayout {
  const unit = Math.max(
    2,
    Math.min(width / (SKYLINE_COLS + 8), (height * 0.6) / (SKYLINE_ROWS + 9)),
  );
  return {
    unit,
    originX: (width - SKYLINE_COLS * unit) / 2,
    baseY: height - unit * 3,
  };
}
