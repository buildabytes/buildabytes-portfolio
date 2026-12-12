import { describe, expect, it, vi } from 'vitest';
import { DUSK, NIGHT, drawSkyline, farHeight, type SceneContext } from '@/lib/drawSkyline';
import { buildBlocks } from '@/lib/skyline';

function fakeContext() {
  const fills: string[] = [];
  const ctx = {
    globalAlpha: 1,
    lineWidth: 1,
    strokeStyle: '',
    _fill: '' as unknown,
    set fillStyle(value: unknown) {
      this._fill = value;
      if (typeof value === 'string') fills.push(value);
    },
    get fillStyle() {
      return this._fill;
    },
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    beginPath: vi.fn(),
    arc: vi.fn(),
    ellipse: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    createLinearGradient: vi.fn(() => ({ addColorStop: vi.fn() })),
  };
  return { ctx: ctx as unknown as SceneContext, raw: ctx, fills };
}

const blocks = buildBlocks();
const frame = (progress: number, palette = DUSK) => {
  const fake = fakeContext();
  drawSkyline(fake.ctx, { width: 1280, height: 760, progress, time: 0, blocks, palette });
  return fake;
};

describe('drawSkyline', () => {
  it('draws only the ground line before any block has landed', () => {
    const { raw } = frame(0);
    expect(raw.clearRect).toHaveBeenCalledWith(0, 0, 1280, 760);
    expect(raw.fillRect).toHaveBeenCalledTimes(1);
    expect(raw.createLinearGradient).not.toHaveBeenCalled();
  });

  it('draws every block in ink once the build is done, with no sky yet', () => {
    const { raw, fills } = frame(0.55);
    expect(raw.createLinearGradient).not.toHaveBeenCalled();
    expect(raw.fillRect.mock.calls.length).toBeGreaterThan(blocks.length);
    expect(fills).toContain('rgb(20,20,19)');
    expect(fills).toContain(DUSK.cursor);
  });

  it('adds the sky, sun, wheel, canopy and lit windows at the end', () => {
    const { raw, fills } = frame(1);
    expect(raw.createLinearGradient).toHaveBeenCalledTimes(1);
    expect(raw.stroke).toHaveBeenCalled();
    expect(raw.ellipse).toHaveBeenCalled();
    expect(fills).toContain(DUSK.sun);
    expect(fills).toContain(DUSK.light);
    expect(fills).toContain('rgb(217,164,65)');
    expect(fills).toContain(DUSK.canopy[2]);
    expect(raw.globalAlpha).toBe(1);
  });

  it('uses the night colors in the dark theme', () => {
    const { fills } = frame(1, NIGHT);
    expect(fills).toContain(NIGHT.sun);
    expect(fills).not.toContain(DUSK.sun);
  });

  it('dims the cursor block on the off half of its blink', () => {
    const fake = fakeContext();
    const alphas: number[] = [];
    fake.raw.fillRect.mockImplementation(() => alphas.push(fake.raw.globalAlpha));
    drawSkyline(fake.ctx, {
      width: 800,
      height: 600,
      progress: 0.56,
      time: 0.75,
      blocks,
      palette: DUSK,
    });
    expect(alphas).toContain(0.25);
  });

  it('keeps distant building heights stable and modest', () => {
    expect(farHeight(4)).toBe(farHeight(4));
    for (let i = 0; i < 40; i++) {
      expect(farHeight(i)).toBeGreaterThanOrEqual(5);
      expect(farHeight(i)).toBeLessThan(14);
    }
  });
});
