import {
  SKYLINE_COLS,
  SPIRES,
  blockState,
  clamp01,
  easeOut,
  mixRgb,
  phases,
  sceneLayout,
  type Block,
  type BuildingId,
  type Rgb,
} from '@/lib/skyline';

export type SkylinePalette = Readonly<{
  /** Block color before dusk: the page's ink */
  ink: Rgb;
  sky: readonly [string, string, string];
  sun: string;
  cloud: string;
  far: string;
  buildings: Readonly<Record<BuildingId, Rgb>>;
  gold: Rgb;
  copper: Rgb;
  cursor: string;
  light: string;
  canopy: readonly [string, string, string];
}>;

export const DUSK: SkylinePalette = {
  ink: [20, 20, 19],
  sky: ['#f6c9a8', '#f9dfc9', '#fbeedd'],
  sun: '#f0a35c',
  cloud: '#fff6ec',
  far: '#dcab97',
  buildings: {
    capitol: [176, 150, 132],
    georgiaPacific: [176, 110, 98],
    westin: [96, 86, 96],
    peachtree191: [188, 140, 118],
    bankOfAmerica: [140, 90, 82],
    truist: [160, 104, 93],
    oneAtlantic: [170, 112, 96],
    filler: [150, 104, 94],
  },
  gold: [217, 164, 65],
  copper: [110, 150, 128],
  cursor: '#4d7c0f',
  light: '#ffe2a8',
  canopy: ['#9fb36a', '#6f8a3e', '#4d6a26'],
};

export const NIGHT: SkylinePalette = {
  ink: [243, 243, 239],
  sky: ['#0b1130', '#18214d', '#2a2f5e'],
  sun: '#f1ead2',
  cloud: '#2b3566',
  far: '#232c58',
  buildings: {
    capitol: [84, 86, 120],
    georgiaPacific: [70, 76, 124],
    westin: [44, 50, 92],
    peachtree191: [80, 84, 132],
    bankOfAmerica: [58, 66, 116],
    truist: [66, 72, 120],
    oneAtlantic: [72, 78, 126],
    filler: [52, 58, 104],
  },
  gold: [214, 170, 78],
  copper: [96, 160, 146],
  cursor: '#bef264',
  light: '#ffd98a',
  canopy: ['#2f4a35', '#223a29', '#15271b'],
};

/** The subset of the 2D canvas API the scene uses. */
export type SceneContext = Pick<
  CanvasRenderingContext2D,
  | 'clearRect'
  | 'fillRect'
  | 'beginPath'
  | 'arc'
  | 'ellipse'
  | 'fill'
  | 'stroke'
  | 'moveTo'
  | 'lineTo'
  | 'createLinearGradient'
> & {
  fillStyle: string | CanvasGradient | CanvasPattern;
  strokeStyle: string | CanvasGradient | CanvasPattern;
  globalAlpha: number;
  lineWidth: number;
};

export type SceneInput = Readonly<{
  width: number;
  height: number;
  /** 0 to 1 */
  progress: number;
  /** Seconds, for the slow ambient motion. Pass 0 for a still frame. */
  time: number;
  blocks: ReadonlyArray<Block>;
  palette: SkylinePalette;
}>;

function pill(ctx: SceneContext, x: number, y: number, w: number, h: number): void {
  const r = h / 2;
  ctx.beginPath();
  ctx.arc(x + r, y + r, r, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.arc(x + w - r, y + r, r, (Math.PI * 3) / 2, Math.PI / 2);
  ctx.fill();
}

/** Height, in blocks, of the distant filler building at slot `i`. Stable for a given slot. */
export function farHeight(i: number): number {
  return 5 + ((i * 37 + 11) % 9);
}

/** Draws one frame of the skyline scene. */
export function drawSkyline(ctx: SceneContext, input: SceneInput): void {
  const { width, height, progress, time, blocks, palette } = input;
  const { unit, originX, baseY } = sceneLayout(width, height);
  const { dusk, lights } = phases(progress);
  const rise = easeOut(dusk);

  ctx.clearRect(0, 0, width, height);

  if (dusk > 0) {
    // sky
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, palette.sky[0]);
    gradient.addColorStop(0.6, palette.sky[1]);
    gradient.addColorStop(1, palette.sky[2]);
    ctx.globalAlpha = dusk;
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // sun (or moon), rising behind the towers
    ctx.fillStyle = palette.sun;
    ctx.beginPath();
    ctx.arc(
      originX + unit * 47,
      baseY - unit * 21 + (1 - rise) * unit * 20,
      unit * 9,
      0,
      Math.PI * 2,
    );
    ctx.fill();

    // clouds, drifting slowly
    const drift = Math.sin(time / 6) * unit * 1.5;
    ctx.fillStyle = palette.cloud;
    pill(ctx, originX + unit * 2 + drift, baseY - unit * 38, unit * 15, unit * 1.6);
    pill(ctx, originX + unit * 6 + drift, baseY - unit * 39.2, unit * 8, unit * 1.6);
    pill(ctx, originX + unit * 40 - drift, baseY - unit * 33, unit * 12, unit * 1.4);

    // distant buildings across the full width
    ctx.fillStyle = palette.far;
    const slot = unit * 3;
    const first = Math.floor(-originX / slot) - 1;
    const last = Math.ceil((width - originX) / slot) + 1;
    for (let i = first; i <= last; i++) {
      if (i % 3 === 0) continue;
      const h = farHeight(Math.abs(i)) * unit;
      ctx.fillRect(originX + i * slot, baseY - h, slot - unit * 0.4, h);
    }

    // the Ferris wheel by the park, turning
    const wheelX = originX - unit * 6;
    const wheelY = baseY - unit * 7;
    const wheelR = unit * 5;
    ctx.strokeStyle = palette.far;
    ctx.lineWidth = Math.max(1, unit * 0.35);
    ctx.beginPath();
    ctx.arc(wheelX, wheelY, wheelR, 0, Math.PI * 2);
    for (let s = 0; s < 8; s++) {
      const angle = time / 5 + (s * Math.PI) / 4;
      ctx.moveTo(wheelX, wheelY);
      ctx.lineTo(wheelX + Math.cos(angle) * wheelR, wheelY + Math.sin(angle) * wheelR);
    }
    ctx.moveTo(wheelX - unit * 2.5, baseY);
    ctx.lineTo(wheelX, wheelY);
    ctx.lineTo(wheelX + unit * 2.5, baseY);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // the ground line the blocks land on, while the scene is still on paper
  if (dusk < 1) {
    ctx.globalAlpha = 1 - dusk;
    ctx.fillStyle = mixRgb(palette.ink, palette.ink, 0);
    ctx.fillRect(originX - unit * 2, baseY, (SKYLINE_COLS + 4) * unit, Math.max(1.5, unit * 0.3));
    ctx.globalAlpha = 1;
  }

  // the blocks
  const gap = Math.max(0.5, unit * 0.07);
  const side = unit - gap * 2;
  const blinkOn = time === 0 || Math.floor(time * 2) % 2 === 0;
  blocks.forEach((block, index) => {
    const { landed, opacity } = blockState(index, blocks.length, progress);
    if (opacity === 0) return;
    const x = originX + block.col * unit + gap;
    const y = baseY - (block.row + 1) * unit + gap - (1 - landed) * unit * 30;
    ctx.globalAlpha = block.accent === 'cursor' && !blinkOn ? opacity * 0.25 : opacity;
    if (block.accent === 'cursor') ctx.fillStyle = palette.cursor;
    else if (block.accent === 'gold') ctx.fillStyle = mixRgb(palette.ink, palette.gold, dusk);
    else if (block.accent === 'copper') ctx.fillStyle = mixRgb(palette.ink, palette.copper, dusk);
    else ctx.fillStyle = mixRgb(palette.ink, palette.buildings[block.building], dusk);
    ctx.fillRect(x, y, side, side);
  });
  ctx.globalAlpha = 1;

  // spires, once the tower under them is standing
  const spireAlpha = clamp01((progress - 0.5) / 0.05);
  if (spireAlpha > 0) {
    ctx.globalAlpha = spireAlpha;
    for (const spire of SPIRES) {
      const isCapitol = spire.col < 10;
      ctx.fillStyle = isCapitol
        ? mixRgb(palette.ink, palette.gold, dusk)
        : mixRgb(palette.ink, palette.buildings.bankOfAmerica, dusk);
      const w = Math.max(1.5, unit * 0.3);
      ctx.fillRect(
        originX + (spire.col + 0.5) * unit - w / 2,
        baseY - (spire.base + spire.height) * unit,
        w,
        spire.height * unit,
      );
    }
    ctx.globalAlpha = 1;
  }

  // lit windows, coming on a few at a time
  if (lights > 0) {
    const lit = blocks.filter((block) => block.lit);
    ctx.fillStyle = palette.light;
    lit.forEach((block, i) => {
      const on = clamp01(lights * lit.length - i);
      if (on === 0) return;
      ctx.globalAlpha = on;
      ctx.fillRect(
        originX + block.col * unit + unit * 0.3,
        baseY - (block.row + 1) * unit + unit * 0.22,
        unit * 0.4,
        unit * 0.56,
      );
    });
    ctx.globalAlpha = 1;
  }

  // tree canopy, rising from below the frame as dusk arrives
  if (dusk > 0) {
    const lift = (1 - rise) * unit * 12;
    const back = unit * 13;
    ctx.fillStyle = palette.canopy[0];
    for (let x = -back; x < width + back; x += back * 1.5) {
      ctx.beginPath();
      ctx.ellipse(x + back * 0.4, baseY + unit * 0.5 + lift, back, unit * 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = palette.canopy[1];
    for (let x = -back * 0.5; x < width + back; x += back * 1.4) {
      ctx.beginPath();
      ctx.ellipse(x, baseY + unit * 2.6 + lift, back * 1.05, unit * 3.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = palette.canopy[2];
    ctx.fillRect(0, baseY + unit * 3.4 + lift, width, unit * 4);
  }
}
