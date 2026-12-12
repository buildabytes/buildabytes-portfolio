import { SiteShell } from '@/components/layout/SiteShell';
import { HeroSection } from '@/components/sections/HeroSection';
import { HomeSections } from '@/components/sections/HomeSections';

export default function HomePage() {
  return (
    <SiteShell>
      <HeroSection />
      <HomeSections />
    </SiteShell>
  );
}
