'use client';

import { DUSK, NIGHT, drawSkyline } from '@/lib/drawSkyline';
import { buildBlocks, clamp01, sceneProgress } from '@/lib/skyline';
import { useEffect, useRef, type ReactNode } from 'react';

const BLOCKS = buildBlocks();
/** How long the opening build takes on load, in milliseconds. */
const INTRO_MS = 1800;
const MAX_PIXEL_RATIO = 2;

/**
 * The home page opening: a screen that stays pinned while the visitor
 * scrolls, with the Atlanta skyline building itself block by block
 * behind the page's heading.
 *
 * Scrolling does not move the scene. It only advances it: blocks land,
 * then dusk colors the city in, then the windows light. Visitors who
 * ask for reduced motion get the finished scene as a still picture.
 */
export function SkylineIntro({ children }: Readonly<{ children: ReactNode }>) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!track || !canvas || !ctx) return;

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

    const scrollAmount = () => {
      const rect = track.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      return distance > 0 ? clamp01(-rect.top / distance) : 0;
    };

    const paint = (now: number) => {
      const scroll = scrollAmount();
      const intro = clamp01((now - startedAt) / INTRO_MS);
      drawSkyline(ctx, {
        width,
        height,
        progress: still ? 1 : sceneProgress(intro, scroll),
        time: still ? 0 : (now - startedAt) / 1000,
        blocks: BLOCKS,
        palette: document.documentElement.dataset.theme === 'dark' ? NIGHT : DUSK,
      });
      if (hintRef.current) hintRef.current.style.opacity = String(clamp01(1 - scroll * 5));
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
    viewWatcher.observe(track);

    if (!still) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
      themeWatcher.disconnect();
      viewWatcher.disconnect();
    };
  }, []);

  return (
    <div
      ref={trackRef}
      className="motion-safe:h-[calc(100svh+700px)] motion-safe:md:h-[calc(100svh+900px)]"
    >
      <section
        aria-label="Introduction"
        className="sticky top-0 isolate h-[100svh] overflow-hidden [background-image:radial-gradient(var(--grid-dot-color)_1px,transparent_1px)] [background-size:22px_22px] motion-reduce:static"
      >
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="The Atlanta skyline, built from square blocks, at dusk"
          className="absolute inset-0 -z-10 size-full"
        />
        <div className="mx-auto max-w-[1280px] px-[5vw] pt-[132px]">{children}</div>
        <p
          ref={hintRef}
          aria-hidden="true"
          className="text-ink pointer-events-none absolute right-[5vw] bottom-6 flex flex-col items-center font-mono text-[0.66rem] font-medium tracking-[0.14em] uppercase motion-reduce:hidden"
        >
          Scroll
          <span className="animate-bounce text-[0.9rem] leading-none">↓</span>
        </p>
      </section>
    </div>
  );
}
