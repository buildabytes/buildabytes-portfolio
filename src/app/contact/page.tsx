import { SiteShell } from '@/components/layout/SiteShell';
import { ContactSection } from '@/components/sections/ContactSection';
import { PageHeader } from '@/components/ui/PageHeader';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  title: 'Contact',
  description: 'How to reach Divya Flick: email, LinkedIn and GitHub.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHeader
        title="Say hello"
        intro="I plan to keep building where platforms and AI agents meet. If you’re working on something like that, I’d love to hear from you."
      />
      <ContactSection />
    </SiteShell>
  );
}
