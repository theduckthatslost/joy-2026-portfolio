import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SelectedWorksSection } from './components/SelectedWorksSection';
import { TechStackSection } from './components/TechStackSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  return (
    <main className="min-h-screen bg-black text-[#E1E0CC] selection:bg-[#DEDBC8] selection:text-black overflow-x-hidden relative">
      {/* Sticky Pill Navigation */}
      <Navigation />

      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: About */}
      <AboutSection />

      {/* Section 3: Work Experience */}
      <ExperienceSection />

      {/* Section 4: Selected Works (Morph Slider) */}
      <SelectedWorksSection />

      {/* Section 5: Tech Stack & Toolkit (LogoLoop) */}
      <TechStackSection />

      {/* Section 6: Contact & Footer */}
      <ContactSection />
    </main>
  );
}

