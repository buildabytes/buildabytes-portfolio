'use client';

import { DUSK, NIGHT, drawSkyline } from '@/lib/drawSkyline';
import { buildBlocks, clamp01 } from '@/lib/skyline';
import { useEffect, useRef, type ReactNode } from 'react';

const BLOCKS = buildBlocks();
/** How long the whole scene takes to play after the page loads, in milliseconds. */
const PLAY_MS = 7000;
const MAX_PIXEL_RATIO = 2;

/**
 * The home page opening: the Atlanta skyline building itself block by
 * block behind the page's heading.
 *
 * The scene plays once by itself when the page loads: blocks land, then
 * dusk colors the city in, then the windows light. After that only the
 * slow ambient motion continues. Visitors who ask for reduced motion
 * get the finished scene as a still picture.
 */
export function SkylineIntro({ children }: Readonly<{ children: ReactNode }>) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const section = sectionRef.current;
    if (!section || !canvas || !ctx) return;

    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const startedAt = performance.now();
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const paint = (now: number) => {
      drawSkyline(ctx, {
        width,
        height,
        progress: still ? 1 : clamp01((now - startedAt) / PLAY_MS),
        time: still ? 0 : (now - startedAt) / 1000,
        blocks: BLOCKS,
        palette: document.documentElement.dataset.theme === 'dark' ? NIGHT : DUSK,
      });
    };

    const loop = (now: number) => {
      paint(now);
      if (visible) frame = requestAnimationFrame(loop);
    };

    resize();
    paint(performance.now());

    const onResize = () => {
      resize();
      paint(performance.now());
    };
    window.addEventListener('resize', onResize);

    // A still picture only needs repainting when the theme changes.
    const themeWatcher = new MutationObserver(() => paint(performance.now()));
    themeWatcher.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    // Only animate while the scene is on screen.
    const viewWatcher = new IntersectionObserver(([entry]) => {
      const nowVisible = entry?.isIntersecting ?? true;
      if (nowVisible && !visible && !still) frame = requestAnimationFrame(loop);
      visible = nowVisible;
    });
    viewWatcher.observe(section);

    if (!still) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      themeWatcher.disconnect();
      viewWatcher.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      className="relative isolate h-[88svh] min-h-[520px] overflow-hidden [background-image:radial-gradient(var(--grid-dot-color)_1px,transparent_1px)] [background-size:22px_22px]"
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="The Atlanta skyline, built from square blocks, at dusk"
        className="absolute inset-0 -z-10 size-full"
      />
      <div className="mx-auto max-w-[1280px] px-[5vw] pt-[132px]">{children}</div>
    </section>
  );
}
