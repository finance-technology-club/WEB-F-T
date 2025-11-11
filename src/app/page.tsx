import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import DomainsSection from '@/components/home/DomainsSection';
import ProjectsSection from '@/components/home/ProjectsSection';
import EventsSection from '@/components/home/EventsSection';
import Ticker from '@/components/Ticker';

/**
 * Home page - Landing page for Finance & Technology Club
 * Features: Hero with animated chart, about section, domains overview, 
 * featured projects, upcoming events, and live ticker
 */
export default function Home() {
  return (
    <div className="w-full">
      {/* Live market ticker */}
      <div className="fixed top-20 left-0 right-0 z-40">
        <Ticker />
      </div>

      {/* Main sections */}
      <div className="pt-12">
        <HeroSection />
        <AboutSection />
        <DomainsSection />
        <ProjectsSection />
        <EventsSection />
      </div>
    </div>
  );
}
