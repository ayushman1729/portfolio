import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';

interface ProjectItem {
  num: string;
  name: string;
  category: string;
  tagline: string;
  url: string;
  image: string;
}

interface BriefProjectItem {
  num: string;
  name: string;
  category: string;
  tagline: string;
  problem: string;
  solution: string;
  tech: string[];
  githubUrl: string;
}

const FEATURED_PROJECTS: ProjectItem[] = [
  {
    num: '01',
    name: 'LeadBot AI — Embeddable Chatbot SaaS',
    category: 'AI / Full-Stack SaaS',
    tagline: 'Multi-tenant AI support & lead-capture chatbot SaaS with 1-line embeddable widget, URL crawler, Gemini AI, and Leads CRM.',
    url: 'https://leatbot.onrender.com',
    image: './projects/leadbot.png',
  },
  {
    num: '02',
    name: 'AttendFlow — Selfie, Geofenced Attendance & Payroll',
    category: 'AI / Full-Stack Production',
    tagline: 'Anti-spoofing attendance & payroll platform (18+ active employees) with MediaPipe eye-blink liveness selfies, GPS geofencing, automated salary & OT calculation, Supabase PostgreSQL, and Excel reports.',
    url: 'https://attendance-app-eqkp.onrender.com',
    image: './projects/attendflow.png',
  },
  {
    num: '03',
    name: 'Blendy — Real Fruit Smoothies',
    category: 'Frontend / Brand & Storefront',
    tagline: 'Interactive 3D flavour carousel storefront with Mix & Match 4-pack builder and slide-out cart.',
    url: 'https://drinkblendy.vercel.app',
    image: './projects/blendy.png',
  },
  {
    num: '04',
    name: 'ClothShop — Nike Runway',
    category: 'Frontend / 3D Carousel',
    tagline: 'Interactive 3D streetwear lookbook with custom <runway-section> element, garment pins, and styling bag.',
    url: 'https://clothshop-mu.vercel.app',
    image: './projects/clothshop.png',
  },
  {
    num: '05',
    name: 'AI Tools Hub',
    category: 'AI / Full-Stack',
    tagline: 'Minimalist AI writing suite with Text Rewriter, Paragraph Generator, Hashtags, and Email Writer.',
    url: 'https://ai-tools-hub-ten-nu.vercel.app',
    image: './projects/ai-tools-hub.png',
  },
  {
    num: '06',
    name: 'SwiftCart AI',
    category: 'AI / GenAI',
    tagline: 'Autonomous customer service agent using LLM Function Calling and live SQLite database operations.',
    url: 'https://ai-support-agent-6rbb.vercel.app',
    image: './projects/swiftcart.png',
  },
  {
    num: '07',
    name: 'TicketRush',
    category: 'Full-Stack',
    tagline: 'High-concurrency flash-sale ticketing engine with PostgreSQL row-level locking and 7-min TTL holds.',
    url: 'https://ticketrush.vercel.app',
    image: './projects/ticketrush.png',
  },
  {
    num: '08',
    name: 'React E-Commerce Dashboard',
    category: 'React / Redux Toolkit',
    tagline:
      'Enterprise React e-commerce admin dashboard (PulseAdmin) built with Redux Toolkit, React Router, live commerce metrics, and Vercel CI/CD.',
    url: 'https://react-admin-dashboard-iota-rosy.vercel.app',
    image: './projects/pulseadmin.png',
  },
  {
    num: '09',
    name: 'EchoPulse',
    category: 'Full-Stack / API',
    tagline: 'In-browser API workbench and telemetry engine with latency tracking and JSON payload inspection.',
    url: 'https://echopulse-nine.vercel.app',
    image: './projects/echopulse.png',
  },
  {
    num: '10',
    name: 'Shri Sai Motors',
    category: 'Full-Stack / Dealership',
    tagline: 'Modern automotive dealership & service website with inventory showcase and booking workflow.',
    url: 'https://shrisaimotors.vercel.app',
    image: './projects/shrisaimotors.png',
  },
  {
    num: '11',
    name: 'Evaville Interior',
    category: 'Frontend / Interior Studio',
    tagline: 'Luxury interior design studio landing page with filterable project gallery, 4-step workflow, and WhatsApp consultation flow.',
    url: 'https://gentle-tartufo-36b538.netlify.app',
    image: './projects/evaville.png',
  },
  {
    num: '12',
    name: 'Rajwada Royal Palace',
    category: 'Frontend / Heritage Wedding Venue',
    tagline: 'Luxury marriage hall & palace lawn showcase with 360° tour, date booking, packages, and WhatsApp inquiry flow.',
    url: 'https://marriage-hall-ashen.vercel.app',
    image: './projects/marriage-hall.png',
  },
  {
    num: '13',
    name: 'Shree Balaji Pharmacy',
    category: 'Frontend / Medical Storefront',
    tagline: 'UP FSDA verified local pharmacy portal with medicine search, prescription upload, WhatsApp ordering, and category filters.',
    url: 'https://medical-store-ten-rho.vercel.app',
    image: './projects/medical-store.png',
  },
];

const MORE_PROJECTS: BriefProjectItem[] = [
  {
    num: '14',
    name: 'E-Commerce Packing Audit & CCTV Playback',
    category: 'Full-Stack / Video & RTSP',
    tagline:
      '2-scan barcode audit pipeline linking warehouse packing events with RTSP & FFmpeg HLS surveillance clips.',
    problem:
      'E-commerce sellers suffer from fraudulent return claims (empty box or wrong item) and spend hours manually searching warehouse CCTV footage.',
    solution:
      'Built an automated 2-scan audit pipeline: (1) START PACKING barcode scan, (2) CARTON CLOSED & SEALED scan logging timestamps and camera channels in MongoDB. Entering an Order ID extracts the exact CCTV clip via RTSP & FFmpeg for zero-lag HLS browser playback.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'FFmpeg', 'RTSP Streams', 'HLS Playback'],
    githubUrl: 'https://github.com/ayushman1729',
  },
  {
    num: '15',
    name: 'RentProof',
    category: 'Full-Stack / Property Tech',
    tagline:
      'Property inspection & rental condition verification platform with Cloudinary media, RBAC, and dispute reports.',
    problem:
      'Tenants and landlords frequently dispute security deposit deductions due to missing verifiable evidence of move-in vs move-out property condition.',
    solution:
      'Engineered a full-stack inspection platform with JWT auth, role-based access control (RBAC), property & tenant invite flows, Cloudinary photo/video uploads, side-by-side condition comparison, and shareable inspection reports.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'JWT Auth'],
    githubUrl: 'https://github.com/ayushman1729',
  },
  {
    num: '16',
    name: 'Modern E-Commerce Storefront',
    category: 'Frontend / Commerce',
    tagline:
      'Mobile-first shopping catalog with category filtering, local cart persistence, and responsive checkout.',
    problem:
      'Creating a fast, mobile-first shopping experience with instant category filtering and persistent cart state without backend latency.',
    solution:
      'Developed a responsive React storefront featuring live product search, category filters, localStorage cart synchronization, and clean checkout flows.',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript ES6+'],
    githubUrl: 'https://github.com/ayushman1729/react-ecommerce-website',
  },
  {
    num: '17',
    name: 'React Context API Todo',
    category: 'React / State API',
    tagline:
      'Task manager built with React Context API and LocalStorage state persistence.',
    problem:
      'Demonstrating clean global state management across nested React components without external state libraries.',
    solution:
      'Implemented a modular task manager leveraging React Context API, custom hooks, and automatic LocalStorage synchronization for persistent data.',
    tech: ['React.js', 'Context API', 'LocalStorage', 'Tailwind CSS'],
    githubUrl: 'https://github.com/ayushman1729/react-todo-app',
  },
  {
    num: '18',
    name: 'React CRUD & API App',
    category: 'React / REST APIs',
    tagline:
      'Full CRUD interface in React with live REST API integration and responsive state updates.',
    problem:
      'Handling create, read, update, and delete operations cleanly with optimistic UI feedback and error states.',
    solution:
      'Built a React CRUD client wired to REST API endpoints with structured form validation, instant list updates, and clean component separation.',
    tech: ['React.js', 'REST APIs', 'JavaScript ES6+'],
    githubUrl: 'https://github.com/ayushman1729/react-crud-app',
  },
];

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, totalCards }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={containerRef} className="h-[85vh] flex items-start justify-center">
      <motion.article
        style={{
          scale,
          top: `calc(5rem + ${index * 20}px)`,
        }}
        className="sticky top-20 md:top-24 w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-5 sm:gap-6"
      >
        {/* Top row */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-2 sm:px-4">
          <div className="flex items-center gap-4 sm:gap-8">
            <span
              className="font-black text-[#D7E2EA] leading-none"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 90px)' }}
            >
              {project.num}
            </span>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60">
                {project.category}
              </span>
              <h3
                className="font-medium uppercase text-[#D7E2EA] leading-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.4vw, 2.2rem)' }}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-4"
                >
                  {project.name}
                </a>
              </h3>
              <p className="text-xs sm:text-sm text-[#D7E2EA]/70 max-w-xl mt-1">
                {project.tagline}
              </p>
            </div>
          </div>

          <LiveProjectButton href={project.url} />
        </div>

        {/* Clickable Front Project Showcase Frame */}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.name} live project`}
          className="group block overflow-hidden rounded-[28px] sm:rounded-[36px] md:rounded-[44px] border border-[#D7E2EA]/25 bg-gradient-to-b from-[#1A1A1E] to-[#101012] p-3 sm:p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between px-3 pb-3 text-[11px] uppercase tracking-widest text-[#D7E2EA]/50">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#D7E2EA]/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D7E2EA]/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#D7E2EA]/25" />
            </div>
            <span className="truncate max-w-[240px] sm:max-w-none">{project.url.replace('https://', '')}</span>
          </div>
          <div className="overflow-hidden rounded-[20px] sm:rounded-[28px] border border-[#D7E2EA]/10 bg-[#0C0C0C]">
            <img
              src={project.image}
              alt={`${project.name} live preview`}
              loading="lazy"
              className="w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              style={{ height: 'clamp(220px, 40vh, 430px)' }}
            />
          </div>
        </a>
      </motion.article>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const [activeBrief, setActiveBrief] = useState<BriefProjectItem | null>(null);

  useEffect(() => {
    if (!activeBrief) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveBrief(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeBrief]);

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-28"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div className="flex flex-col gap-10">
        {FEATURED_PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.num}
            project={project}
            index={index}
            totalCards={FEATURED_PROJECTS.length}
          />
        ))}
      </div>

      {/* Additional Projects (opens Project Brief instead of raw GitHub) */}
      <div className="relative z-20 bg-[#0C0C0C] pt-16 max-w-6xl mx-auto">
        <h3 className="text-sm uppercase tracking-widest text-[#D7E2EA]/60 mb-6">
          More Projects (14–18)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MORE_PROJECTS.map(item => (
            <button
              key={item.num}
              type="button"
              onClick={() => setActiveBrief(item)}
              className="group text-left rounded-[32px] border border-[#D7E2EA]/30 bg-[#121212] p-6 sm:p-8 flex flex-col justify-between gap-4 transition-colors duration-200 hover:border-[#D7E2EA] hover:bg-[#181818] cursor-pointer"
            >
              <div className="flex items-start justify-between gap-4 w-full">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                    {item.num} · {item.category}
                  </span>
                  <h4 className="text-xl sm:text-2xl font-medium uppercase text-[#D7E2EA] mt-1 group-hover:underline underline-offset-4">
                    {item.name}
                  </h4>
                </div>
                <span className="shrink-0 rounded-full border border-[#D7E2EA]/50 px-4 py-1.5 text-xs uppercase tracking-widest text-[#D7E2EA] group-hover:bg-[#D7E2EA] group-hover:text-[#0C0C0C] transition-colors">
                  Open
                </span>
              </div>
              <p className="text-sm text-[#D7E2EA]/70 leading-relaxed">{item.tagline}</p>
              <div className="flex flex-wrap gap-2 pt-1">
                {item.tech.map(t => (
                  <span
                    key={t}
                    className="rounded-full border border-[#D7E2EA]/25 px-2.5 py-0.5 text-[11px] uppercase tracking-wider text-[#D7E2EA]/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Project Brief Modal */}
      {activeBrief && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setActiveBrief(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-title"
        >
          <div
            className="w-full max-w-2xl rounded-[32px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] flex flex-col gap-5 max-h-[90vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60">
                  {activeBrief.num} · {activeBrief.category}
                </span>
                <h3 id="brief-title" className="text-2xl sm:text-3xl font-bold uppercase mt-1">
                  {activeBrief.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveBrief(null)}
                aria-label="Close project brief"
                className="w-10 h-10 rounded-full border border-[#D7E2EA]/40 flex items-center justify-center hover:bg-[#D7E2EA]/10 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#141416] p-4 sm:p-5">
              <div className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mb-1.5">
                Problem
              </div>
              <p className="text-sm text-[#D7E2EA]/85 leading-relaxed">{activeBrief.problem}</p>
            </div>

            <div className="rounded-2xl border border-[#D7E2EA]/15 bg-[#141416] p-4 sm:p-5">
              <div className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mb-1.5">
                Architecture &amp; Solution
              </div>
              <p className="text-sm text-[#D7E2EA]/85 leading-relaxed">{activeBrief.solution}</p>
            </div>

            <div>
              <div className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/50 mb-2">
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {activeBrief.tech.map(t => (
                  <span
                    key={t}
                    className="rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-xs uppercase tracking-wider text-[#D7E2EA]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2 border-t border-[#D7E2EA]/15">
              <a
                href={activeBrief.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/75 hover:text-[#D7E2EA] underline underline-offset-4"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                View Source Code
              </a>
              <button
                type="button"
                onClick={() => setActiveBrief(null)}
                className="rounded-full bg-[#D7E2EA] text-[#0C0C0C] px-6 py-2 text-xs font-medium uppercase tracking-widest hover:opacity-90 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
