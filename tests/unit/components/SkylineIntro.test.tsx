import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SkylineIntro } from '@/components/client/SkylineIntro';

function fakeCanvasContext() {
  return {
    globalAlpha: 1,
    lineWidth: 1,
    strokeStyle: '',
    fillStyle: '',
    setTransform: vi.fn(),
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
}

function stubMotionPreference(reduced: boolean) {
  // Assigned directly, not with vi.stubGlobal, so clearing it leaves the
  // IntersectionObserver stub from tests/setup.ts in place.
  window.matchMedia = vi.fn(() => ({ matches: reduced })) as never;
}

const original = HTMLCanvasElement.prototype.getContext;

afterEach(() => {
  HTMLCanvasElement.prototype.getContext = original;
  Reflect.deleteProperty(window, 'matchMedia');
  vi.restoreAllMocks();
});

describe('<SkylineIntro />', () => {
  it('shows its children and names the picture for screen readers', () => {
    render(
      <SkylineIntro>
        <h1>Divya Flick</h1>
      </SkylineIntro>,
    );
    expect(screen.getByRole('heading', { name: 'Divya Flick' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /atlanta skyline/i })).toBeInTheDocument();
  });

  it('paints the finished scene once, and does not animate, when motion is reduced', () => {
    const ctx = fakeCanvasContext();
    HTMLCanvasElement.prototype.getContext = vi.fn(() => ctx) as never;
    stubMotionPreference(true);
    const raf = vi.spyOn(window, 'requestAnimationFrame');

    render(<SkylineIntro>hello</SkylineIntro>);

    expect(ctx.setTransform).toHaveBeenCalled();
    expect(ctx.clearRect).toHaveBeenCalledTimes(1);
    // the finished scene has a sky; an unfinished one does not
    expect(ctx.createLinearGradient).toHaveBeenCalledTimes(1);
    expect(raf).not.toHaveBeenCalled();
  });

  it('starts animating when motion is allowed, and stops when removed', () => {
    const ctx = fakeCanvasContext();
    HTMLCanvasElement.prototype.getContext = vi.fn(() => ctx) as never;
    stubMotionPreference(false);
    const raf = vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(42);
    const cancel = vi.spyOn(window, 'cancelAnimationFrame');

    const { unmount } = render(<SkylineIntro>hello</SkylineIntro>);
    expect(raf).toHaveBeenCalledTimes(1);
    // the opening frame is still on paper: no sky yet
    expect(ctx.createLinearGradient).not.toHaveBeenCalled();

    unmount();
    expect(cancel).toHaveBeenCalledWith(42);
  });

  it('repaints when the window is resized', () => {
    const ctx = fakeCanvasContext();
    HTMLCanvasElement.prototype.getContext = vi.fn(() => ctx) as never;
    stubMotionPreference(true);

    render(<SkylineIntro>hello</SkylineIntro>);
    window.dispatchEvent(new Event('resize'));

    expect(ctx.clearRect).toHaveBeenCalledTimes(2);
  });
});
