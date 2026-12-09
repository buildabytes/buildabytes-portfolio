import type { ReactNode } from 'react';

type FigureProps = Readonly<{ caption: string; children: ReactNode }>;

function Figure({ caption, children }: FigureProps) {
  return (
    <figure className="my-2 flex flex-col gap-3">
      {children}
      <figcaption className="text-mute text-[0.95rem] leading-[1.45] italic">{caption}</figcaption>
    </figure>
  );
}

const HOSTED = ['Health', 'Showcase', 'Autopilot'] as const;

/** One shared host, three independently owned features. */
export function SharedHostFigure() {
  return (
    <Figure caption="Three features now share one foundation, instead of each one building its own hosting and teardown.">
      <div className="bg-surface flex flex-col gap-4 p-5">
        <span className="text-mute font-mono text-[0.72rem] tracking-[0.06em] uppercase">
          Copilot app shell · one shared host for every MFE
        </span>
        <ul className="grid gap-3 sm:grid-cols-3">
          {HOSTED.map((name) => (
            <li key={name} className="border-ink bg-paper flex flex-col gap-0.5 border px-3.5 py-3">
              <span className="text-[1.05rem] font-bold">{name}</span>
              <span className="text-mute font-mono text-[0.7rem]">its own team</span>
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  );
}

/** Redundant loader requests on a cold load of Health: six before, none after. */
export function LoaderRequestsFigure() {
  return (
    <Figure caption="Redundant loader requests on a cold load of Health, before and after.">
      <div
        role="img"
        aria-label="Six redundant requests before, zero after"
        className="bg-surface flex flex-wrap items-baseline gap-x-6 gap-y-2 px-5 py-6"
      >
        <span className="text-mute text-[clamp(3.2rem,12vw,5.5rem)] leading-[0.9] font-extrabold line-through decoration-[0.07em]">
          6
        </span>
        <span className="text-mute text-[2rem]" aria-hidden="true">
          →
        </span>
        <span className="border-acid border-b-[0.12em] text-[clamp(3.2rem,12vw,5.5rem)] leading-[0.9] font-extrabold">
          0
        </span>
      </div>
    </Figure>
  );
}

const REVIEW_GAPS = ['repository state conventions', 'unmount-order lifecycle checks'] as const;

/** The gaps closed in the team's mfe-review agent skill. */
export function ReviewGapsFigure() {
  return (
    <Figure caption="Each one came from a real review where the skill missed something.">
      <div className="bg-surface overflow-x-auto px-5 py-4 font-mono text-[0.84rem] leading-[1.9]">
        <div className="text-mute">mfe-review · gaps I closed</div>
        <ul>
          {REVIEW_GAPS.map((gap) => (
            <li key={gap} className="whitespace-nowrap">
              <span className="text-acid mr-2 font-medium" aria-hidden="true">
                ✓
              </span>
              {gap}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  );
}
