import React from 'react';
import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';
import { Navbar, PageRoute } from './Navbar.tsx';
import { LivingPortrait } from './LivingPortrait';

interface HeroSectionProps {
  onContactClick: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick, onNavigate }) => {
  return (
    <section
      className="relative h-screen flex flex-col justify-between bg-[#0C0C0C]"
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
      <div className="mt-auto flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
        <FadeIn immediate delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[240px] md:max-w-[300px]"
            style={{ fontSize: 'clamp(0.7rem, 1.3vw, 1.35rem)' }}
          >
            a full-stack &amp; ai engineer crafting scalable systems — with Mina, my interactive 3D companion
          </p>
        </FadeIn>

        <FadeIn immediate delay={0.5} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
};
