import { SiteShell } from '@/components/layout/SiteShell';
import { StoryCardsSection } from '@/components/sections/StoryCardsSection';
import { StorySection } from '@/components/sections/StorySection';
import { PageHeader } from '@/components/ui/PageHeader';
import { pageMetadata } from '@/lib/pageMetadata';
import Image from 'next/image';

export const metadata = pageMetadata({
  title: 'Story',
  description:
    'How Divya Flick went from EdTech platforms to building the shell of the Microsoft 365 Copilot app and teaching AI agents to help, told newest first.',
  path: '/story',
});

export default function StoryPage() {
  return (
    <SiteShell>
      <PageHeader
        title="My story"
        intro="The short version first. Each part has a longer telling below, newest first."
        aside={
          <Image
            src="/images/divya-flick-overlook.jpg"
            alt="Divya Flick at a stone overlook, with trees and city towers behind her"
            width={492}
            height={615}
            sizes="(min-width: 768px) 240px, 112px"
            className="border-line size-28 rounded-md border object-cover object-[50%_30%] md:h-[300px] md:w-[240px]"
          />
        }
      />
      <StoryCardsSection />
      <StorySection />
    </SiteShell>
  );
}
