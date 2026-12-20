import React from 'react';
import { motion } from 'framer-motion';

const SYSTEM_CARDS = [
  {
    title: 'Full-Stack Web',
    sub: 'Next.js 15, React, TypeScript & Tailwind CSS',
    rotate: -4,
    pos: 'lg:col-start-1 lg:row-start-1',
  },
  {
    title: 'AI & LLM Agents',
    sub: 'Gemini Function Calling & verified DB tools',
    rotate: 2,
    pos: 'lg:col-start-2 lg:row-start-1',
  },
  {
    title: 'PostgreSQL & SQL',
    sub: 'Row-level locking & 0 double-bookings',
    rotate: 4,
    pos: 'lg:col-start-3 lg:row-start-1',
  },
  {
    title: 'RTSP & HLS Video',
    sub: 'FFmpeg transcoding for zero-lag playback',
    rotate: 3,
    pos: 'lg:col-start-1 lg:row-start-3',
  },
  {
    title: 'API & Telemetry',
    sub: 'FastAPI, Node.js, JWT auth & CORS proxies',
    rotate: -2,
    pos: 'lg:col-start-2 lg:row-start-3',
  },
  {
    title: 'Quality & Testing',
    sub: 'Jest, React Testing Library & CI/CD',
    rotate: -4,
    pos: 'lg:col-start-3 lg:row-start-3',
  },
];

export const MotionSystemCards: React.FC = () => {
  return (
    <section id="services" className="bg-[#0C0C0C] text-[#F5F4F0] px-5 sm:px-8 md:px-12 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-center">
        {/* Top Row Cards */}
        {SYSTEM_CARDS.slice(0, 3).map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 24, rotate: card.rotate * 1.4 }}
            whileInView={{ opacity: 1, y: 0, rotate: card.rotate }}
            whileHover={{ rotate: 0, scale: 1.04, y: -4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="rounded-2xl bg-[#F5F4F0] text-[#0C0C0C] p-6 shadow-2xl border border-white/10"
          >
            <div className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {card.title}
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-[#0C0C0C]/70">
              <span className="h-2 w-2 rounded-full bg-[#FF5500] shrink-0" />
              <span>{card.sub}</span>
            </div>
          </motion.div>
        ))}

        {/* Center Headline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="sm:col-span-2 lg:col-span-3 py-8 sm:py-10 text-center"
        >
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            I build the{' '}
            <span className="font-serif-italic text-[#FF5500] font-normal">
              system
            </span>{' '}
            behind the product.
          </h2>
        </motion.div>

        {/* Bottom Row Cards */}
        {SYSTEM_CARDS.slice(3).map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 24, rotate: card.rotate * 1.4 }}
            whileInView={{ opacity: 1, y: 0, rotate: card.rotate }}
            whileHover={{ rotate: 0, scale: 1.04, y: -4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="rounded-2xl bg-[#F5F4F0] text-[#0C0C0C] p-6 shadow-2xl border border-white/10"
          >
            <div className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {card.title}
            </div>
            <div className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-[#0C0C0C]/70">
              <span className="h-2 w-2 rounded-full bg-[#FF5500] shrink-0" />
              <span>{card.sub}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
