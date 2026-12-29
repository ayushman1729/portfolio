import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface CounterProps {
  to: number;
  suffix?: string;
  label: string;
  sub: string;
}

const AnimatedCounter: React.FC<CounterProps> = ({ to, suffix = '', label, sub }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    const dur = 1100;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * to));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);

  return (
    <div ref={ref} className="flex flex-col gap-1.5 border-l-2 border-[#FF5500] pl-5 py-1">
      <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#0C0C0C] tabular-nums">
        {val}
        <span className="text-[#FF5500]">{suffix}</span>
      </div>
      <div className="text-sm sm:text-base font-bold uppercase tracking-wide text-[#0C0C0C]">
        {label}
      </div>
      <div className="text-xs sm:text-sm text-[#0C0C0C]/65 max-w-xs">{sub}</div>
    </div>
  );
};

const CLUSTERS = [
  { name: 'Frontend & Motion', count: '15+ Components', x: '26%', y: '28%' },
  { name: 'AI & LLM Agents', count: 'Gemini Calling', x: '72%', y: '28%' },
  { name: 'PostgreSQL & Locking', count: '0 Double-Book', x: '30%', y: '72%' },
  { name: 'RTSP & HLS Video', count: 'Zero-Lag FFmpeg', x: '76%', y: '72%' },
];

export const MotionMetrics: React.FC = () => {
  return (
    <section id="about" className="bg-[#F5F4F0] text-[#0C0C0C] rounded-t-[36px] sm:rounded-t-[52px] px-5 sm:px-8 md:px-12 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto flex flex-col gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-3"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF5500]">
            • Shipped In Production
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight max-w-3xl">
            Every number comes from systems built, tested, and hardened.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatedCounter
            to={18}
            suffix="+"
            label="Shipped Projects"
            sub="13 live Vercel, Netlify & Render deployments + 5 full-stack/React systems."
          />
          <AnimatedCounter
            to={15}
            suffix="+"
            label="Reusable UI Modules"
            sub="WordPress to Next.js migration & component library at GVD."
          />
          <AnimatedCounter
            to={8}
            suffix="+"
            label="Production REST APIs"
            sub="JWT auth, role validation & Postman-verified schemas."
          />
          <AnimatedCounter
            to={50}
            suffix="+"
            label="Concurrent Load Tested"
            sub="Zero double-bookings via PostgreSQL row-level locking."
          />
        </div>

        {/* Dark Cluster Radar Strip (inspired by Video 2's glowing node map) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative rounded-[32px] bg-[#0C0C0C] text-[#F5F4F0] p-6 sm:p-10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 flex flex-col gap-4 z-10">
            <span className="text-xs uppercase tracking-widest text-[#FF5500] font-semibold">
              • Engineering Architecture
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
              From pixel-perfect UI to atomic{' '}
              <span className="font-serif-italic text-[#FF5500] font-normal">
                database locks.
              </span>
            </h3>
            <p className="text-sm text-[#F5F4F0]/70 leading-relaxed">
              Working as a Software Engineer at Genius Vision Digital (GVD), Gurugram — delivering Next.js platforms, RTSP-to-HLS FFmpeg pipelines, and autonomous LLM agents.
            </p>
          </div>

          <div className="lg:col-span-7 relative min-h-[220px] sm:h-[260px] rounded-2xl border border-[#F5F4F0]/10 bg-[#121215] overflow-hidden">
            {/* Subtle grid */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(#FF5500 1.2px, transparent 1.2px)',
                backgroundSize: '22px 22px',
              }}
            />

            {/* Mobile: clean stacked list so labels never collide */}
            <div className="relative z-10 grid grid-cols-1 gap-2.5 p-4 sm:hidden">
              {CLUSTERS.map((node, idx) => (
                <motion.div
                  key={node.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * idx, duration: 0.35 }}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#FF5500]/40 bg-[#0C0C0C]/90 px-3.5 py-2.5 shadow-md"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="relative flex h-3 w-3 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5500] opacity-65" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF5500]" />
                    </span>
                    <span className="text-xs font-semibold text-[#F5F4F0] truncate">
                      {node.name}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#FF5500] font-bold shrink-0">
                    {node.count}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Tablet/Desktop: spatial glowing node map */}
            <div className="hidden sm:block relative w-full h-full">
              {CLUSTERS.map((node, idx) => (
                <motion.div
                  key={node.name}
                  initial={{ scale: 0.7, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 * idx, duration: 0.45 }}
                  style={{ left: node.x, top: node.y }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5"
                >
                  <span className="relative flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5500] opacity-65" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-[#FF5500] border-2 border-[#0C0C0C]" />
                  </span>
                  <div className="whitespace-nowrap rounded-lg border border-[#FF5500]/50 bg-[#0C0C0C]/90 px-2.5 py-1 text-[11px] font-semibold shadow-lg">
                    {node.name}{' '}
                    <span className="text-[#FF5500] font-bold">{node.count}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
