import React from 'react';
import { FadeIn } from './FadeIn';

const SERVICES = [
  {
    num: '01',
    name: 'Full-Stack Web',
    description:
      'End-to-end web applications built with Next.js 15, React, TypeScript, and Node.js with clean architecture and responsive UI.',
  },
  {
    num: '02',
    name: 'AI & LLM Agents',
    description:
      'Autonomous AI workflows using Gemini API function calling, tool-based agent design, and verified database operations.',
  },
  {
    num: '03',
    name: 'Backend & Databases',
    description:
      'High-concurrency APIs with PostgreSQL, Prisma ORM, MongoDB, row-level locking, and transaction-safe data pipelines.',
  },
  {
    num: '04',
    name: 'Video & Streaming',
    description:
      'Low-latency RTSP-to-HLS media pipelines with FFmpeg transcoding for real-time surveillance and zero-lag browser playback.',
  },
  {
    num: '05',
    name: 'UI / UX & Motion',
    description:
      'Clean, modern, and conversion-focused interfaces crafted with Tailwind CSS, Framer Motion, and sharp visual hierarchy.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.num} delay={i * 0.1} y={30}>
            <div className="flex items-start sm:items-center gap-6 sm:gap-12 md:gap-16 py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 last:border-b-0">
              <span
                className="font-black text-[#0C0C0C] leading-none shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.num}
              </span>

              <div className="flex flex-col gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};
