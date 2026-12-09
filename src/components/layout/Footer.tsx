import { SITE } from '@/config/site';
import { currentYear } from '@/lib/format';

export function Footer() {
  return (
    <footer className="border-line mx-auto grid max-w-[1280px] grid-cols-1 gap-1.5 border-t px-[5vw] pt-[18px] pb-10 sm:grid-cols-3">
      <span className="text-mute font-mono text-[0.68rem] tracking-[0.04em] uppercase">
        Designed &amp; built by {SITE.name}
      </span>
      <span className="text-acid font-mono text-[0.68rem] tracking-[0.04em] uppercase sm:text-center">
        @buildabytes
      </span>
      <span className="text-mute font-mono text-[0.68rem] tracking-[0.04em] uppercase sm:text-right">
        © {currentYear()} — Set on a grid
      </span>
    </footer>
  );
}
