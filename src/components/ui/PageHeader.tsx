import type { ReactNode } from 'react';

type PageHeaderProps = Readonly<{
  title: string;
  intro: string;
  /** Optional picture shown beside the heading */
  aside?: ReactNode;
}>;

/** The heading block at the top of an inner page. */
export function PageHeader({ title, intro, aside }: PageHeaderProps) {
  return (
    <header className="mx-auto grid max-w-[1280px] gap-x-12 gap-y-7 px-[5vw] pt-[132px] pb-[40px] md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
      {aside ? <div className="md:order-last">{aside}</div> : null}
      <div>
        <h1 className="text-[clamp(2.8rem,8vw,5.2rem)] leading-[0.95] font-medium tracking-[-0.035em] text-balance">
          {title}
          <span
            className="bg-acid ml-[0.12em] inline-block size-[0.18em] align-baseline"
            aria-hidden="true"
          />
        </h1>
        <p className="text-ink mt-6 max-w-[44ch] text-[1.25rem] leading-[1.5]">{intro}</p>
      </div>
    </header>
  );
}
