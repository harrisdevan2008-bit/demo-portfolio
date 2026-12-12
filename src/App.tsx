import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/hero/HeroSection';
import { DoorsSection } from './components/doors/DoorsSection';
import { AppDevelopmentSection } from './components/showcases/AppDevelopmentSection';
import { WebDevelopmentSection } from './components/showcases/WebDevelopmentSection';
import { VideoSection } from './components/showcases/VideoSection';
import { UiUxSection } from './components/showcases/UiUxSection';
import { GraphicDesignSection } from './components/showcases/GraphicDesignSection';
import { MyStorySection } from './components/story/MyStorySection';
import { Timeline2024Section } from './components/timeline/Timeline2024Section';
import { ContactSection } from './components/contact/ContactSection';
import { useActiveSection } from './hooks/useActiveSection';
import { NAV_ITEMS } from './data/navigation';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function App() {
  const activeSection = useActiveSection(SECTION_IDS, 'home');

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07080A] text-[#F3F4F6]">
        {/* Subtle atmospheric lighting & film grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -top-40 left-1/2 h-[34rem] w-[62rem] -translate-x-1/2 rounded-full bg-[#E2B86B]/[0.045] blur-[140px]" />
          <div className="cinematic-grain absolute inset-0" />
        </div>

        <Navbar activeSection={activeSection} />

        <main id="main-content" className="relative z-10">
          {/* 1. HERO */}
          <HeroSection />

          <div className="section-divider" />

          {/* 2. DOORS */}
          <DoorsSection />

          <div className="section-divider" />

          {/* 3. APP DEVELOPMENT */}
          <AppDevelopmentSection />

          <div className="section-divider" />

          {/* 4. WEB DEVELOPMENT */}
          <WebDevelopmentSection />

          <div className="section-divider" />

          {/* 5. VIDEO */}
          <VideoSection />

          <div className="section-divider" />

          {/* 6. UI/UX DESIGN */}
          <UiUxSection />

          <div className="section-divider" />

          {/* 7. GRAPHIC DESIGN */}
          <GraphicDesignSection />

          <div className="section-divider" />

          {/* 8. MY STORY */}
          <MyStorySection />

          <div className="section-divider" />

          {/* 9. ADDITIONAL - 2024 */}
          <Timeline2024Section />

          <div className="section-divider" />

          {/* 10. CONTACT */}
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
