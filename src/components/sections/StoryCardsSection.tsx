import { STORY_CARDS } from '@/content';
import { ArrowDown } from 'lucide-react';

/**
 * The short version: one card per thread of the story, each linking
 * down to its chapter. A skimmer gets the whole picture here.
 */
export function StoryCardsSection() {
  return (
    <section aria-label="The short version" className="mx-auto max-w-[1280px] px-[5vw] pb-[56px]">
      <ul className="grid gap-x-14 md:grid-cols-2">
        {STORY_CARDS.map((card) => (
          <li key={card.title} className="border-line flex flex-col gap-2 border-t py-6">
            <h2 className="text-[1.05rem] font-extrabold tracking-[-0.01em]">{card.title}</h2>
            <p className="text-grey max-w-[52ch] text-[1.04rem] leading-[1.55]">{card.text}</p>
            <a
              href={`#${card.target}`}
              className="border-acid text-ink hover:text-acid mt-1 inline-flex items-center gap-1.5 self-start border-b-2 pb-[2px] text-[0.9rem] font-semibold no-underline transition-colors"
            >
              {card.cta}
              <ArrowDown size={14} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
