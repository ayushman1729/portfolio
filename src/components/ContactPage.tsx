import React, { useState } from 'react';
import { Mail, Phone, MapPin, ExternalLink, Copy, Check } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';

export const ContactPage: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = 'ayushman7310@gmail.com';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="min-h-[calc(100vh-88px)] px-5 sm:px-8 md:px-10 py-16 sm:py-24 flex flex-col items-center justify-center bg-[#0C0C0C]">
      <div className="w-full max-w-4xl flex flex-col items-center text-center gap-10">
        <FadeIn delay={0} y={30}>
          <h1
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 11vw, 140px)' }}
          >
            Contact
          </h1>
        </FadeIn>

        <FadeIn delay={0.15} y={20}>
          <p className="text-[#D7E2EA]/80 text-base sm:text-xl max-w-xl leading-relaxed">
            Available for Full-Stack Engineering, Next.js / React architecture, and AI agent integrations. Reach out directly below.
          </p>
        </FadeIn>

        <FadeIn delay={0.25} y={20} className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          <div className="rounded-[28px] border border-[#D7E2EA]/25 bg-[#121212] p-4 sm:p-6 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
            <a href={`mailto:${email}`} className="flex items-center gap-2.5 sm:gap-3 text-sm sm:text-base hover:underline min-w-0 flex-1">
              <Mail className="w-5 h-5 shrink-0 text-[#BBCCD7]" />
              <span className="truncate">{email}</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider px-3 sm:px-3.5 py-2 rounded-full border border-[#D7E2EA]/30 hover:bg-[#D7E2EA]/10 cursor-pointer shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <a
            href="tel:+916393663934"
            className="rounded-[28px] border border-[#D7E2EA]/25 bg-[#121212] p-6 flex items-center gap-3 text-sm sm:text-base hover:border-[#D7E2EA]/60 transition-colors"
          >
            <Phone className="w-5 h-5 shrink-0 text-[#BBCCD7]" />
            <span>+91 6393663934</span>
          </a>

          <div className="rounded-[28px] border border-[#D7E2EA]/25 bg-[#121212] p-6 flex items-center gap-3 text-sm sm:text-base">
            <MapPin className="w-5 h-5 shrink-0 text-[#BBCCD7]" />
            <span>Gurugram, Haryana, India (IST)</span>
          </div>

          <div className="rounded-[28px] border border-[#D7E2EA]/25 bg-[#121212] p-6 flex items-center gap-4">
            <a
              href="https://github.com/ayushman1729"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/30 py-2.5 text-xs uppercase tracking-widest hover:bg-[#D7E2EA]/10"
            >
              <ExternalLink className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ayushman1729"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/30 py-2.5 text-xs uppercase tracking-widest hover:bg-[#D7E2EA]/10"
            >
              <ExternalLink className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.35} y={20}>
          <ContactButton href={`mailto:${email}`} />
        </FadeIn>
      </div>
    </section>
  );
};
