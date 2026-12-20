import React, { useState } from 'react';
import { X, Mail, Phone, ExternalLink, Copy, Check } from 'lucide-react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div
        className="w-full max-w-md rounded-[32px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA]"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 id="contact-modal-title" className="text-2xl font-bold uppercase tracking-wide">
            Get in Touch
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-10 h-10 rounded-full border border-[#D7E2EA]/40 flex items-center justify-center hover:bg-[#D7E2EA]/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-[#D7E2EA]/75 mb-6 leading-relaxed">
          Available for Full-Stack Engineering, Next.js / React architecture, and AI agent integrations.
        </p>

        <div className="flex flex-col gap-3 mb-6">
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 rounded-2xl border border-[#D7E2EA]/20 px-4 py-3">
            <a href={`mailto:${email}`} className="flex items-center gap-2.5 sm:gap-3 text-sm hover:underline min-w-0 flex-1">
              <Mail className="w-4 h-4 shrink-0" />
              <span className="truncate">{email}</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider px-3 py-1.5 rounded-full border border-[#D7E2EA]/30 hover:bg-[#D7E2EA]/10 cursor-pointer shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <a
            href="tel:+916393663934"
            className="flex items-center gap-3 rounded-2xl border border-[#D7E2EA]/20 px-4 py-3 text-sm hover:bg-[#D7E2EA]/5"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>+91 6393663934</span>
          </a>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <a
              href="https://github.com/ayushman1729"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/30 py-2.5 text-xs uppercase tracking-widest hover:bg-[#D7E2EA]/10"
            >
              <ExternalLink className="w-4 h-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ayushman1729"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/30 py-2.5 text-xs uppercase tracking-widest hover:bg-[#D7E2EA]/10"
            >
              <ExternalLink className="w-4 h-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
