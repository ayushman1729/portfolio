import React from 'react';
import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';
import { Navbar, PageRoute } from './Navbar.tsx';
import { LivingPortrait } from './LivingPortrait';
import { MinaVoiceAssistant } from './MinaVoiceAssistant';

interface HeroSectionProps {
  onContactClick: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick, onNavigate }) => {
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

      {/* Centered Living Portrait */}
      <LivingPortrait />

      {/* Bottom Bar */}
      <div className="mt-auto flex flex-col gap-3 px-4 sm:px-6 md:px-10 pb-5 sm:pb-8 md:pb-10 relative z-20">
        <div className="flex justify-center md:hidden">
          <MinaVoiceAssistant />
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
            <MinaVoiceAssistant />
          </div>

          <FadeIn immediate delay={0.5} y={20}>
            <ContactButton onClick={onContactClick} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
