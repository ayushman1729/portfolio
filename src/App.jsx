import { useEffect, useState } from 'react';
import { MotionHero } from './components/MotionHero';
import { MotionMetrics } from './components/MotionMetrics';
import { MotionSystemCards } from './components/MotionSystemCards';
import { ProjectsSection } from './components/ProjectsSection';
import { MotionOutro } from './components/MotionOutro';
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
    <div className="min-h-screen bg-[#0C0C0C] text-[#F5F4F0]" style={{ overflowX: 'clip' }}>
      {page === 'home' && (
        <main>
          <MotionHero onNavigate={navigate} />
          <MotionMetrics />
          <MotionSystemCards />
          <ProjectsSection />
          <MotionOutro />
        </main>
      )}

      {page === 'about' && (
        <main>
          <div className="bg-[#0C0C0C] pb-8">
            <Navbar currentPage="about" onNavigate={navigate} />
          </div>
          <MotionMetrics />
          <MotionSystemCards />
          <MotionOutro />
        </main>
      )}

      {page === 'services' && (
        <main>
          <Navbar currentPage="services" onNavigate={navigate} />
          <MotionSystemCards />
          <MotionOutro />
        </main>
      )}

      {page === 'projects' && (
        <main>
          <div className="bg-[#0C0C0C] pb-8">
            <Navbar currentPage="projects" onNavigate={navigate} />
          </div>
          <ProjectsSection />
          <MotionOutro />
        </main>
      )}

      {page === 'contact' && (
        <main>
          <Navbar currentPage="contact" onNavigate={navigate} />
          <ContactPage />
        </main>
      )}
    </div>
  );
}
