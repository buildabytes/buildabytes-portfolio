type TagListProps = Readonly<{
  tags: ReadonlyArray<string>;
}>;

export function TagList({ tags }: TagListProps) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((t) => (
        <li
          key={t}
          className="border-line bg-surface/40 text-grey rounded-sm border px-[7px] py-[3px] font-mono text-[0.66rem]"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
