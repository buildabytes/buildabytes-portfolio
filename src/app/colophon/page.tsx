import { SiteShell } from '@/components/layout/SiteShell';
import { ColophonSection } from '@/components/sections/ColophonSection';
import { PageHeader } from '@/components/ui/PageHeader';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  title: 'Colophon',
  description:
    'How divyaflick.com is built: the stack, the typefaces, and its measured performance and accessibility scores.',
  path: '/colophon',
});

export default function ColophonPage() {
  return (
    <SiteShell>
      <PageHeader
        title="How this site is built"
        intro="The stack, the typefaces, and the numbers I hold it to."
      />
      <ColophonSection />
    </SiteShell>
  );
}
