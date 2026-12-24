import { motion } from 'framer-motion';
import { ArrowUp, Instagram, Facebook, Twitter } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface FooterProps {
  onOpenReserve: () => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onOpenReserve }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#D8C3A5]/15 bg-[#120e0c] pt-20 text-[#F5EBDD]">
      {/* Faint giant background brand wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden text-center font-serif text-[clamp(4.5rem,17vw,15rem)] font-medium leading-none tracking-[0.06em] text-[#F5EBDD]/[0.025]"
      >
        DOOM&apos;S
      </div>

      <div className="relative mx-auto -mt-12 max-w-7xl px-6 pb-14 lg:-mt-24 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-[#D8C3A5]/15 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B77B45]/60 bg-[#24150F]">
                <svg width="22" height="22" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                  <circle cx="32" cy="32" r="24" stroke="#B77B45" strokeWidth="2.4" />
                  <path
                    d="M32 14C22 22 42 42 32 50"
                    stroke="#F5EBDD"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <div>
                <p className="font-serif text-2xl tracking-[0.2em] text-[#F5EBDD]">
                  DOOM&apos;S CAFE
                </p>
                <p className="text-[9px] uppercase tracking-[0.38em] text-[#B77B45]">
                  A Little Dark. A Lot of Flavour.
                </p>
              </div>
            </a>
            <p className="mt-5 max-w-sm text-sm font-light leading-7 text-[#D8C3A5]/72">
              A fictional specialty coffee house crafted as a study in editorial typography,
              shadow-rich atmosphere, and smooth front-end motion design.
            </p>
            <button
              type="button"
              onClick={onOpenReserve}
              className="mt-6 rounded-full border border-[#B77B45]/60 px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5EBDD] transition-colors hover:bg-[#B77B45] hover:text-[#151311]"
            >
              Reserve a Table
            </button>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#B77B45]">Explore</p>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="nav-link-underline text-sm font-light text-[#D8C3A5]/80 transition-colors hover:text-[#F5EBDD]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Social Column */}
          <div className="md:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#B77B45]">
              Opening Hours (Sample)
            </p>
            <div className="mt-5 space-y-2 text-sm font-light text-[#D8C3A5]/80">
              <p className="flex justify-between border-b border-[#D8C3A5]/10 pb-2">
                <span>Monday – Friday</span>
                <span className="text-[#F5EBDD]">08:00 — 22:30</span>
              </p>
              <p className="flex justify-between border-b border-[#D8C3A5]/10 pb-2">
                <span>Saturday – Sunday</span>
                <span className="text-[#F5EBDD]">09:00 — 23:30</span>
              </p>
            </div>

            <div className="mt-7 flex items-center gap-3">
              {[
                { label: 'Instagram placeholder', icon: Instagram },
                { label: 'Facebook placeholder', icon: Facebook },
                { label: 'Twitter placeholder', icon: Twitter },
              ].map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#contact"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8C3A5]/20 text-[#D8C3A5]/80 transition-all hover:border-[#B77B45] hover:bg-[#B77B45] hover:text-[#151311]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="text-center text-xs text-[#D8C3A5]/55 sm:text-left">
            <p>© {new Date().getFullYear()} Doom&apos;s Cafe. All rights reserved.</p>
            <p className="mt-1 text-[11px] text-[#D8C3A5]/45">
              Fictional brand showcase · Sample prices, testimonials &amp; placeholder contact info.
            </p>
          </div>

          <MagneticButton
            onClick={scrollToTop}
            ariaLabel="Back to top"
            cursorLabel="Top"
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#D8C3A5]/25 bg-[#24150F]/80 px-5 py-2.5 text-[10px] uppercase tracking-[0.26em] text-[#F5EBDD] transition-colors hover:border-[#B77B45] hover:bg-[#B77B45] hover:text-[#151311]"
          >
            <span>Back to Top</span>
            <motion.span
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
