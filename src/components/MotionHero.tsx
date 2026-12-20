import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { PageRoute } from './Navbar.tsx';

interface MotionHeroProps {
  onNavigate: (page: PageRoute) => void;
}

export const MotionHero: React.FC<MotionHeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-between bg-[#0C0C0C] text-[#F5F4F0] overflow-hidden">
      {/* Subtle orange radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full opacity-20 blur-[140px]"
        style={{ background: '#FF5500' }}
      />

      {/* Top Nav */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 flex items-center justify-between px-5 sm:px-8 md:px-12 pt-6 md:pt-8"
      >
        <a
          href="#/"
          onClick={e => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2.5 text-sm font-bold tracking-wider uppercase"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5500]" />
          <span>Ayushman</span>
        </a>

        <nav className="flex items-center gap-4 sm:gap-7 text-xs sm:text-sm font-medium uppercase tracking-wider text-[#F5F4F0]/80">
          <a
            href="#about"
            onClick={e => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="hover:text-[#FF5500] transition-colors"
          >
            About
          </a>
          <a
            href="#projects"
            onClick={e => {
              e.preventDefault();
              onNavigate('projects');
            }}
            className="hover:text-[#FF5500] transition-colors"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={e => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="rounded-full bg-[#FF5500] px-4 py-1.5 text-[#0C0C0C] font-semibold hover:bg-[#ff6d24] transition-colors"
          >
            Let&apos;s talk
          </a>
        </nav>
      </motion.header>

      {/* Main Kinetic Stage */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 md:px-12 py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Left: Kinetic Typography */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif-italic text-2xl sm:text-3xl md:text-4xl text-[#F5F4F0]/85"
          >
            Hi, I&apos;m
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold uppercase tracking-tight leading-[0.9] text-[13vw] sm:text-[10vw] lg:text-[5.8rem]"
          >
            <span className="inline-flex items-center flex-wrap gap-x-3">
              <span>AYUSH</span>
              <span className="inline-block h-[0.72em] w-[1.35em] rounded-full bg-[#FF5500] shadow-[0_0_40px_rgba(255,85,0,0.65)] align-middle" />
              <span>MAN</span>
            </span>
            <br />
            <span className="text-[#F5F4F0]">SINGH</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="flex items-center gap-2.5 text-sm sm:text-base text-[#F5F4F0]/75"
          >
            <span className="h-2 w-2 rounded-full bg-[#FF5500]" />
            <span>Full-Stack &amp; AI Engineer · Gurugram / Berlin-ready</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight pt-2"
          >
            I turn complexity into{' '}
            <span className="text-[#FF5500]">clarity.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <a
              href="#projects"
              onClick={e => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF5500] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0C0C0C] hover:bg-[#ff6d24] transition-transform hover:scale-[1.03]"
            >
              <span>Explore 14 Projects</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F4F0]/30 px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#F5F4F0] hover:border-[#FF5500] hover:text-[#FF5500] transition-colors cursor-pointer"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Right: Rotating Circular Ring + Real Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <div className="relative w-[270px] h-[270px] sm:w-[340px] sm:h-[340px] flex items-center justify-center">
            {/* Rotating SVG Ring */}
            <svg
              viewBox="0 0 300 300"
              className="w-full h-full animate-spin-slow"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="circlePath"
                  d="M 150, 150 m -122, 0 a 122,122 0 1,1 244,0 a 122,122 0 1,1 -244,0"
                />
              </defs>
              <circle
                cx="150"
                cy="150"
                r="138"
                fill="none"
                stroke="#FF5500"
                strokeWidth="1.5"
                strokeOpacity="0.45"
              />
              <circle
                cx="150"
                cy="150"
                r="108"
                fill="none"
                stroke="#FF5500"
                strokeWidth="2.5"
              />
              <text
                fill="#F5F4F0"
                fontSize="11.5"
                fontWeight="600"
                letterSpacing="3.2"
              >
                <textPath href="#circlePath">
                  FULL-STACK ENGINEER · AI AGENTS · NEXT.JS · POSTGRESQL ·
                </textPath>
              </text>
            </svg>

            {/* Inner Circular Portrait */}
            <div className="absolute w-[186px] h-[186px] sm:w-[236px] sm:h-[236px] rounded-full overflow-hidden border-2 border-[#FF5500] shadow-[0_0_50px_rgba(255,85,0,0.3)] bg-[#161618]">
              <img
                src="./ayushman.jpg"
                alt="Ayushman Singh"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Orange Progress Bar */}
      <div className="relative z-10 px-5 sm:px-8 md:px-12 pb-5 flex items-center justify-between text-[11px] uppercase tracking-widest text-[#F5F4F0]/50">
        <span>Software Engineer · Genius Vision Digital</span>
        <div className="hidden sm:block h-1 w-40 rounded-full bg-[#F5F4F0]/10 overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full bg-[#FF5500]"
          />
        </div>
      </div>
    </section>
  );
};
