import { cn } from '@/lib/cn';
import Link from 'next/link';
import type { ReactNode } from 'react';

type ArrowLinkProps = Readonly<{
  href: string;
  /** External links open in a new tab and show an up-right arrow */
  external?: boolean;
  className?: string;
  children: ReactNode;
}>;

const STYLE =
  'border-acid text-ink hover:text-acid inline-flex items-baseline gap-1.5 self-start border-b-2 pb-[2px] font-semibold no-underline transition-colors';

/** A text link that ends in an arrow, e.g. "Read my story →". */
export function ArrowLink({ href, external = false, className, children }: ArrowLinkProps) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cn(STYLE, className)}>
        {children}
        <span aria-hidden="true">↗</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cn(STYLE, className)}>
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
