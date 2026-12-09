type SectionHeadingProps = Readonly<{
  /** Optional decorative number label */
  num?: string;
  title: string;
}>;

export function SectionHeading({ num, title }: SectionHeadingProps) {
  return (
    <div className="mb-11 flex items-baseline gap-[18px]">
      {num ? <span className="text-acid font-mono text-[0.82rem] font-medium">{num}</span> : null}
      <span className="text-base font-extrabold tracking-[0.03em] uppercase">{title}</span>
      <span className="bg-line h-px flex-1 self-center" />
    </div>
  );
}
