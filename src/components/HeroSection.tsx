import React, { useEffect, useState } from 'react';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';
import { ContactButton } from './ContactButton';
import { Navbar, PageRoute } from './Navbar.tsx';
import { LivingPortrait } from './LivingPortrait';

interface HeroSectionProps {
  onContactClick: () => void;
  onNavigate: (page: PageRoute) => void;
}

const JACK_PORTRAIT_URL =
  'https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png';

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick, onNavigate }) => {
  const [showMina, setShowMina] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setShowMina(prev => !prev);
    }, 30000);
    return () => window.clearInterval(timer);
  }, [showMina]);

  return (
    <section
      className="relative h-[100svh] sm:h-screen flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Navbar */}
      <Navbar currentPage="home" onNavigate={onNavigate} />

      {/* Massive Gradient Heading */}
      <div className="overflow-hidden px-3 sm:px-6 md:px-8 relative z-0">
        <FadeIn immediate delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-[0.95] whitespace-nowrap w-full text-center text-[8.6vw] sm:text-[9.4vw] md:text-[9.8vw] lg:text-[10.4vw] mt-4 sm:mt-4 md:-mt-5">
            Hi, i&apos;m ayushman
          </h1>
        </FadeIn>
      </div>

      {/* Character 1 (First on load): Jack Magnetic Portrait */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 transition-opacity duration-700 ease-in-out ${
          !showMina ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={showMina}
      >
        <FadeIn immediate delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src={JACK_PORTRAIT_URL}
              alt="Jack 3D creator portrait"
              className="w-full h-auto object-contain select-none pointer-events-none"
              draggable={false}
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Character 2 (Auto-swaps every 30s): Mina Living Portrait */}
      <LivingPortrait active={showMina} />

      {/* Bottom Bar */}
      <div className="mt-auto flex flex-col gap-3 px-4 sm:px-6 md:px-10 pb-5 sm:pb-8 md:pb-10 relative z-20">
        <div className="flex justify-center md:hidden">
          <div
            role="group"
            aria-label="Switch 3D character"
            className="inline-flex items-center gap-1 rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/85 p-1 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setShowMina(false)}
              className={`rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-widest transition-colors cursor-pointer ${
                !showMina ? 'bg-[#D7E2EA] text-[#0C0C0C]' : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
              }`}
            >
              01 · Jack
            </button>
            <button
              type="button"
              onClick={() => setShowMina(true)}
              className={`rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-widest transition-colors cursor-pointer ${
                showMina ? 'bg-[#D7E2EA] text-[#0C0C0C]' : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
              }`}
            >
              02 · Mina
            </button>
          </div>
        </div>

        <div className="flex justify-between items-end gap-4">
          <FadeIn immediate delay={0.35} y={20}>
            <p
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
              style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
            >
              a full-stack &amp; ai engineer crafting scalable and intelligent web systems
            </p>
          </FadeIn>

          <div className="hidden md:flex">
            <div
              role="group"
              aria-label="Switch 3D character"
              className="inline-flex items-center gap-1 rounded-full border border-[#D7E2EA]/25 bg-[#0C0C0C]/85 p-1 backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => setShowMina(false)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer ${
                  !showMina ? 'bg-[#D7E2EA] text-[#0C0C0C]' : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
                }`}
              >
                01 · Jack
              </button>
              <button
                type="button"
                onClick={() => setShowMina(true)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer ${
                  showMina ? 'bg-[#D7E2EA] text-[#0C0C0C]' : 'text-[#D7E2EA]/70 hover:text-[#D7E2EA]'
                }`}
              >
                02 · Mina
              </button>
            </div>
          </div>

          <FadeIn immediate delay={0.5} y={20}>
            <ContactButton onClick={onContactClick} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
