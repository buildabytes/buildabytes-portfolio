import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { StoryCardsSection } from '@/components/sections/StoryCardsSection';
import { StorySection } from '@/components/sections/StorySection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ColophonSection } from '@/components/sections/ColophonSection';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main id="main" tabIndex={-1}>
        <div id="top" />
        <HeroSection />
        <StoryCardsSection />
        <StorySection />
        <ContactSection />
        <ColophonSection />
      </main>
      <Footer />
    </div>
  );
}
