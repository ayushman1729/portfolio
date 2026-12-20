import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { PageRoute } from './Navbar.tsx';

interface MotionHeroProps {
  onNavigate: (page: PageRoute) => void;
}

const GREETING = "Hi, I'm";
const FIRST_NAME = 'AYUSHMAN';
const LAST_NAME = 'SINGH';

export const MotionHero: React.FC<MotionHeroProps> = ({ onNavigate }) => {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-between bg-[#0C0C0C] text-[#F5F4F0] overflow-hidden">
      {/* Subtle orange radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full opacity-25 blur-[140px]"
        style={{ background: '#FF5500' }}
      />

      {/* Top Nav */}
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 w-full max-w-7xl mx-auto flex items-center justify-between gap-4 px-5 sm:px-8 md:px-12 pt-6 md:pt-8"
      >
        <a
          href="#/"
          onClick={e => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase shrink-0"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5500]" />
          <span>Ayushman</span>
        </a>

        <nav className="flex items-center gap-3 sm:gap-6 text-[11px] sm:text-sm font-medium uppercase tracking-wider text-[#F5F4F0]/80">
          <a
            href="#about"
            onClick={e => {
              e.preventDefault();
              onNavigate('about');
            }}
            className="hover:text-[#FF5500] transition-colors whitespace-nowrap"
          >
            About
          </a>
          <a
            href="#projects"
            onClick={e => {
              e.preventDefault();
              onNavigate('projects');
            }}
            className="hover:text-[#FF5500] transition-colors whitespace-nowrap"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={e => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="rounded-full bg-[#FF5500] px-3.5 sm:px-4 py-1.5 text-[#0C0C0C] font-semibold hover:bg-[#ff6d24] transition-colors whitespace-nowrap shrink-0"
          >
            Let&apos;s talk
          </a>
        </nav>
      </motion.header>

      {/* Main Kinetic Stage */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-12 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        {/* Left: Kinetic Typewriter / Stagger Typography */}
        <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
          {/* Animated "Hi, I'm" write-in */}
          <div className="font-serif-italic text-2xl sm:text-3xl md:text-4xl text-[#F5F4F0]/90 flex">
            {GREETING.split('').map((ch, idx) => (
              <motion.span
                key={`g-${idx}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.08 + idx * 0.045 }}
                className="inline-block whitespace-pre"
              >
                {ch}
              </motion.span>
            ))}
          </div>

          {/* Single-line AYUSHMAN + SINGH with kinetic letter reveal */}
          <h1 className="font-extrabold uppercase tracking-tight leading-[0.92] text-[11vw] sm:text-[4.2rem] md:text-[5rem] lg:text-[5.2rem] xl:text-[5.8rem]">
            <span className="block whitespace-nowrap overflow-hidden">
              {FIRST_NAME.split('').map((ch, idx) => (
                <motion.span
                  key={`f-${idx}`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.35 + idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {ch}
                </motion.span>
              ))}
            </span>

            <span className="mt-1 flex items-center gap-3 sm:gap-4 whitespace-nowrap overflow-hidden">
              <span>
                {LAST_NAME.split('').map((ch, idx) => (
                  <motion.span
                    key={`l-${idx}`}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.68 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
              <motion.span
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="inline-block h-[0.62em] w-[1.25em] rounded-full bg-[#FF5500] shadow-[0_0_40px_rgba(255,85,0,0.7)]"
              />
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="flex items-center gap-2.5 text-sm sm:text-base text-[#F5F4F0]/75"
          >
            <span className="h-2 w-2 rounded-full bg-[#FF5500] animate-pulse" />
            <span>Full-Stack &amp; AI Engineer · Gurugram / Berlin-ready</span>
          </motion.div>

          {/* Animated statement write-in */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.12 }}
            className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight pt-1"
          >
            I turn complexity into{' '}
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 1.32 }}
              className="inline-block text-[#FF5500]"
            >
              clarity.
            </motion.span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.42 }}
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

        {/* Right: Rotating Circular Ring + Warm Orange-Matched Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -12 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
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

            {/* Inner Circular Portrait — graded to match #0C0C0C + #FF5500 theme */}
            <div className="absolute w-[186px] h-[186px] sm:w-[236px] sm:h-[236px] rounded-full overflow-hidden border-2 border-[#FF5500] shadow-[0_0_60px_rgba(255,85,0,0.4)] bg-[#1A0D06]">
              <img
                src="./ayushman.jpg"
                alt="Ayushman Singh"
                className="w-full h-full object-cover object-top brightness-95 contrast-115 saturate-90 sepia-[0.18]"
              />
              {/* Warm orange studio rim & vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, rgba(255,85,0,0.12) 35%, rgba(12,12,12,0.58) 100%)',
                  mixBlendMode: 'multiply',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,85,0,0.18) 0%, transparent 45%, rgba(255,85,0,0.22) 100%)',
                  mixBlendMode: 'soft-light',
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Orange Progress Bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 md:px-12 pb-5 flex items-center justify-between text-[11px] uppercase tracking-widest text-[#F5F4F0]/50">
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
