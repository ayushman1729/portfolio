import React from 'react';
import { motion } from 'framer-motion';

export const MotionOutro: React.FC = () => {
  return (
    <section id="contact" className="bg-[#0C0C0C] px-4 sm:px-6 md:px-10 pb-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65 }}
        className="max-w-6xl mx-auto rounded-[36px] sm:rounded-[48px] bg-[#FF5500] text-[#0C0C0C] p-8 sm:p-12 md:p-16 shadow-2xl"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#0C0C0C] shrink-0 bg-[#0C0C0C]">
            <img
              src="./ayushman.jpg"
              alt="Ayushman Singh"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none">
            Ayushman Singh
          </h2>
        </div>

        <div className="my-7 h-[2px] w-full bg-[#0C0C0C]/80 relative">
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-[#0C0C0C]" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="text-sm sm:text-base font-semibold">
            Full-Stack &amp; AI Software Engineer · Gurugram, India (Open to Berlin / Remote)
          </div>
          <div className="font-serif-italic text-4xl sm:text-5xl md:text-6xl leading-none">
            Let&apos;s talk.
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="mailto:ayushman7310@gmail.com"
            className="rounded-full border border-[#0C0C0C] bg-[#0C0C0C] text-[#F5F4F0] px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-transparent hover:text-[#0C0C0C] transition-colors"
          >
            ayushman7310@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/ayushman1729"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#0C0C0C] px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-[#0C0C0C] hover:text-[#F5F4F0] transition-colors"
          >
            linkedin.com/in/ayushman1729
          </a>
          <a
            href="https://github.com/ayushman1729"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#0C0C0C] px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-[#0C0C0C] hover:text-[#F5F4F0] transition-colors"
          >
            github.com/ayushman1729
          </a>
          <a
            href="tel:+916393663934"
            className="rounded-full border border-[#0C0C0C] px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-[#0C0C0C] hover:text-[#F5F4F0] transition-colors"
          >
            +91 6393663934
          </a>
        </div>
      </motion.div>
    </section>
  );
};
