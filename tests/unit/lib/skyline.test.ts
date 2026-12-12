import { describe, expect, it } from 'vitest';
import {
  BUILDINGS,
  SKYLINE_COLS,
  SKYLINE_ROWS,
  blockState,
  buildBlocks,
  clamp01,
  easeOut,
  mixRgb,
  phases,
  scatter,
  sceneLayout,
  sceneProgress,
} from '@/lib/skyline';

describe('buildBlocks', () => {
  const blocks = buildBlocks();

  it('makes one block per cell of every building', () => {
    const cells = BUILDINGS.reduce((sum, b) => sum + b.heights.reduce((a, h) => a + h, 0), 0);
    expect(blocks).toHaveLength(cells);
  });

  it('fits the declared grid with no overlapping blocks', () => {
    const seen = new Set(blocks.map((b) => `${b.col},${b.row}`));
    expect(seen.size).toBe(blocks.length);
    expect(Math.max(...blocks.map((b) => b.col))).toBe(SKYLINE_COLS - 1);
    expect(Math.max(...blocks.map((b) => b.row))).toBe(SKYLINE_ROWS - 1);
  });

  it('orders blocks bottom row first so the city rises evenly', () => {
    const rows = blocks.map((b) => b.row);
    expect(rows).toEqual([...rows].sort((a, b) => a - b));
  });

  it('puts the single cursor block on top of the tallest tower', () => {
    const cursors = blocks.filter((b) => b.accent === 'cursor');
    expect(cursors).toHaveLength(1);
    expect(cursors[0]).toMatchObject({ building: 'bankOfAmerica', row: SKYLINE_ROWS - 1 });
  });

  it('gives the Capitol a gold dome and One Atlantic Center a copper roof', () => {
    expect(blocks.some((b) => b.building === 'capitol' && b.accent === 'gold')).toBe(true);
    expect(blocks.some((b) => b.building === 'capitol' && b.accent === 'none')).toBe(true);
    expect(blocks.some((b) => b.building === 'oneAtlantic' && b.accent === 'copper')).toBe(true);
  });

  it('lights some windows but never an accent block', () => {
    const lit = blocks.filter((b) => b.lit);
    expect(lit.length).toBeGreaterThan(50);
    expect(lit.length).toBeLessThan(blocks.length / 3);
    expect(lit.every((b) => b.accent === 'none')).toBe(true);
  });
});

describe('progress helpers', () => {
  it('clamps to the 0 to 1 range', () => {
    expect(clamp01(-2)).toBe(0);
    expect(clamp01(0.4)).toBe(0.4);
    expect(clamp01(3)).toBe(1);
  });

  it('eases from 0 to 1, fast first', () => {
    expect(easeOut(0)).toBe(0);
    expect(easeOut(1)).toBe(1);
    expect(easeOut(0.5)).toBeGreaterThan(0.5);
  });

  it('mixes two colors', () => {
    expect(mixRgb([0, 0, 0], [100, 200, 50], 0)).toBe('rgb(0,0,0)');
    expect(mixRgb([0, 0, 0], [100, 200, 50], 0.5)).toBe('rgb(50,100,25)');
    expect(mixRgb([0, 0, 0], [100, 200, 50], 9)).toBe('rgb(100,200,50)');
  });

  it('gives the same scattered number for the same cell', () => {
    expect(scatter(3, 7)).toBe(scatter(3, 7));
    expect(scatter(3, 7)).toBeGreaterThanOrEqual(0);
    expect(scatter(3, 7)).toBeLessThan(97);
  });

  it('runs the stages in order: build, then dusk, then lights', () => {
    expect(phases(0)).toEqual({ build: 0, dusk: 0, lights: 0 });
    expect(phases(0.55)).toMatchObject({ build: 1, dusk: 0, lights: 0 });
    expect(phases(0.8).dusk).toBeCloseTo(1);
    expect(phases(0.8).lights).toBe(0);
    expect(phases(1)).toEqual({ build: 1, dusk: 1, lights: 1 });
  });

  it('lands the first block before the last', () => {
    expect(blockState(0, 100, 0)).toEqual({ landed: 0, opacity: 0 });
    expect(blockState(0, 100, 0.2)).toEqual({ landed: 1, opacity: 1 });
    expect(blockState(99, 100, 0.2)).toEqual({ landed: 0, opacity: 0 });
    expect(blockState(99, 100, 0.6)).toEqual({ landed: 1, opacity: 1 });
  });

  it('starts the scene partly built and lets scrolling finish it', () => {
    expect(sceneProgress(0, 0)).toBe(0);
    expect(sceneProgress(1, 0)).toBeCloseTo(0.35);
    expect(sceneProgress(1, 1)).toBe(1);
    expect(sceneProgress(5, 5)).toBe(1);
  });
});

describe('sceneLayout', () => {
  it('uses the full width on a phone', () => {
    const { unit, originX } = sceneLayout(390, 760);
    expect(unit).toBeCloseTo(390 / (SKYLINE_COLS + 8));
    expect(originX).toBeGreaterThan(0);
    expect(originX + SKYLINE_COLS * unit).toBeLessThan(390);
  });

  it('keeps the skyline to about 60% of the height on a wide screen', () => {
    const { unit, baseY } = sceneLayout(1600, 800);
    expect(unit * SKYLINE_ROWS).toBeLessThan(800 * 0.6);
    expect(baseY).toBeLessThan(800);
  });
});
