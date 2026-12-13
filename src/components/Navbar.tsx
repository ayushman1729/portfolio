import React from 'react';
import { FadeIn } from './FadeIn';

export type PageRoute = 'home' | 'about' | 'services' | 'projects' | 'contact';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#/' },
  { id: 'about', label: 'About', href: '#/about' },
  { id: 'services', label: 'Services', href: '#/services' },
  { id: 'projects', label: 'Projects', href: '#/projects' },
  { id: 'contact', label: 'Contact', href: '#/contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  return (
    <FadeIn delay={0} y={-20} as="header" className="relative z-30 px-4 sm:px-6 md:px-10 pt-5 sm:pt-6 md:pt-8">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-between gap-2 text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-sm md:text-lg lg:text-[1.4rem]"
      >
        {NAV_ITEMS.map(item => {
          const active = currentPage === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={e => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              aria-current={active ? 'page' : undefined}
              className={`transition-opacity duration-200 hover:opacity-70 ${
                active ? 'underline underline-offset-8 decoration-2' : ''
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>
    </FadeIn>
  );
};
