import { useEffect, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactModal } from './components/ContactModal';
import { ContactPage } from './components/ContactPage';
import { Navbar } from './components/Navbar.tsx';

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'about' || raw === 'services' || raw === 'projects' || raw === 'contact') {
    return raw;
  }
  return 'home';
}

export default function App() {
  const [page, setPage] = useState(parseHashRoute);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      setPage(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = next => {
    const nextHash = next === 'home' ? '#/' : `#/${next}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setPage(next);
  };

  return (
    <div
      className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: 'clip', fontFamily: "'Kanit', sans-serif" }}
    >
      {page === 'home' && (
        <main>
          <HeroSection
            onContactClick={() => navigate('contact')}
            onNavigate={navigate}
          />
          <MarqueeSection />
          <AboutSection onContactClick={() => navigate('contact')} />
          <ServicesSection />
          <ProjectsSection />
        </main>
      )}

      {page === 'about' && (
        <main>
          <Navbar currentPage="about" onNavigate={navigate} />
          <AboutSection onContactClick={() => navigate('contact')} />
        </main>
      )}

      {page === 'services' && (
        <main>
          <div className="bg-[#0C0C0C] pb-10">
            <Navbar currentPage="services" onNavigate={navigate} />
          </div>
          <ServicesSection />
        </main>
      )}

      {page === 'projects' && (
        <main>
          <div className="bg-[#0C0C0C] pb-10">
            <Navbar currentPage="projects" onNavigate={navigate} />
          </div>
          <ProjectsSection />
        </main>
      )}

      {page === 'contact' && (
        <main>
          <Navbar currentPage="contact" onNavigate={navigate} />
          <ContactPage />
        </main>
      )}

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}
