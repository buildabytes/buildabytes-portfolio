import { SiteShell } from '@/components/layout/SiteShell';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { PageHeader } from '@/components/ui/PageHeader';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata({
  title: 'Projects',
  description:
    'Projects by Divya Flick: the Microsoft 365 Copilot app shell and agent skills at work, and the buildabytes side projects built on her own time.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <SiteShell>
      <PageHeader
        title="Select projects"
        intro="A few things I built, at work and on my own time."
      />
      <ProjectsSection />
    </SiteShell>
  );
}
