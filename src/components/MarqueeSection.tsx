import React, { useEffect, useRef, useState } from 'react';

interface MarqueeTile {
  src: string;
  title: string;
  url: string;
}

const PROJECT_TILES: MarqueeTile[] = [
  {
    src: './projects/leadbot.png',
    title: 'LeadBot AI — Embeddable Chatbot SaaS',
    url: 'https://leatbot.onrender.com',
  },
  {
    src: './projects/attendflow.png',
    title: 'AttendFlow — Selfie & Geofenced Attendance',
    url: 'https://attendance-app-eqkp.onrender.com',
  },
  {
    src: './projects/blendy.png',
    title: 'Blendy — Real Fruit Smoothies',
    url: 'https://drinkblendy.vercel.app',
  },
  {
    src: './projects/clothshop.png',
    title: 'ClothShop — Nike Runway',
    url: 'https://clothshop-mu.vercel.app',
  },
  {
    src: './projects/ai-tools-hub.png',
    title: 'AI Tools Hub',
    url: 'https://ai-tools-hub-ten-nu.vercel.app',
  },
  {
    src: './projects/swiftcart.png',
    title: 'SwiftCart AI',
    url: 'https://ai-support-agent-6rbb.vercel.app',
  },
  {
    src: './projects/ticketrush.png',
    title: 'TicketRush',
    url: 'https://ticketrush.vercel.app',
  },
  {
    src: './projects/pulseadmin.png',
    title: 'React E-Commerce Dashboard',
    url: 'https://react-admin-dashboard-iota-rosy.vercel.app',
  },
  {
    src: './projects/echopulse.png',
    title: 'EchoPulse',
    url: 'https://echopulse-nine.vercel.app',
  },
  {
    src: './projects/shrisaimotors.png',
    title: 'Shri Sai Motors',
    url: 'https://shrisaimotors.vercel.app',
  },
  {
    src: './projects/evaville.png',
    title: 'Evaville Interior',
    url: 'https://gentle-tartufo-36b538.netlify.app',
  },
  {
    src: './projects/marriage-hall.png',
    title: 'Rajwada Royal Palace',
    url: 'https://marriage-hall-ashen.vercel.app',
  },
  {
    src: './projects/medical-store.png',
    title: 'Shree Balaji Pharmacy',
    url: 'https://medical-store-ten-rho.vercel.app',
  },
];

const ROW_1 = [...PROJECT_TILES, ...PROJECT_TILES, ...PROJECT_TILES];
const ROW_2 = [
  ...PROJECT_TILES.slice().reverse(),
  ...PROJECT_TILES.slice().reverse(),
  ...PROJECT_TILES.slice().reverse(),
];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.offsetTop;
      const value = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(value);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translate3d(${offset - 200}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {ROW_1.map((tile, i) => (
            <a
              key={`r1-${i}`}
              href={tile.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${tile.title}`}
              className="group relative w-[420px] h-[270px] shrink-0 rounded-2xl border-2 border-[#D7E2EA]/70 bg-[#1B1B1F] p-2 transition-colors duration-200 hover:border-[#D7E2EA] block"
            >
              <div className="w-full h-full overflow-hidden rounded-xl bg-[#0C0C0C]">
                <img
                  src={tile.src}
                  alt={tile.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <span className="absolute bottom-4 left-4 rounded-full border border-[#D7E2EA]/25 bg-black/80 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] backdrop-blur-sm">
                {tile.title}
              </span>
            </a>
          ))}
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translate3d(${-(offset - 200)}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {ROW_2.map((tile, i) => (
            <a
              key={`r2-${i}`}
              href={tile.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${tile.title}`}
              className="group relative w-[420px] h-[270px] shrink-0 rounded-2xl border-2 border-[#D7E2EA]/70 bg-[#1B1B1F] p-2 transition-colors duration-200 hover:border-[#D7E2EA] block"
            >
              <div className="w-full h-full overflow-hidden rounded-xl bg-[#0C0C0C]">
                <img
                  src={tile.src}
                  alt={tile.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <span className="absolute bottom-4 left-4 rounded-full border border-[#D7E2EA]/25 bg-black/80 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] backdrop-blur-sm">
                {tile.title}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
