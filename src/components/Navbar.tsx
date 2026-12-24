import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { LUXURY_EASE } from '../animations/variants';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  scrolled: boolean;
  onOpenReserve: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Menu', href: '#menu', id: 'menu' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar({ scrolled, onOpenReserve }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: LUXURY_EASE }}
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#D8C3A5]/15 bg-[#151311]/88 py-3.5 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-[#151311]/75 via-[#151311]/25 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Brand Logo */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus-visible:outline-[#B77B45]"
            aria-label="Doom's Cafe home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B77B45]/60 bg-[#24150F]/80 transition-transform duration-500 group-hover:rotate-12 group-hover:border-[#D8C3A5]">
              <svg width="20" height="20" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                <circle cx="32" cy="32" r="24" stroke="#B77B45" strokeWidth="2.4" />
                <path
                  d="M32 14C22 22 42 42 32 50"
                  stroke="#F5EBDD"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg font-semibold tracking-[0.22em] text-[#F5EBDD] sm:text-xl">
                DOOM&apos;S
              </span>
              <span className="mt-1 text-[9px] uppercase tracking-[0.42em] text-[#B77B45]">
                Cafe · Roastery
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  data-active={isActive}
                  className={`nav-link-underline text-[11px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 ${
                    isActive ? 'text-[#F5EBDD]' : 'text-[#D8C3A5]/75 hover:text-[#F5EBDD]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <MagneticButton
                onClick={onOpenReserve}
                cursorLabel="Book"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#B77B45]/70 bg-[#24150F]/75 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5EBDD] backdrop-blur-sm transition-all duration-300 hover:border-[#F5EBDD] hover:bg-[#B77B45] hover:text-[#151311]"
              >
                <span>Reserve a Table</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C3A5]/25 bg-[#24150F]/75 text-[#F5EBDD] transition-colors hover:border-[#B77B45] lg:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#151311]/98 px-8 pb-12 pt-28 backdrop-blur-2xl lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <nav className="flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ delay: 0.05 * idx, duration: 0.45, ease: LUXURY_EASE }}
                  className="group flex items-baseline justify-between border-b border-[#D8C3A5]/15 pb-4"
                >
                  <span className="font-serif text-4xl font-light text-[#F5EBDD] transition-colors group-hover:text-[#B77B45]">
                    {link.label}
                  </span>
                  <span className="text-[10px] tracking-[0.25em] text-[#B77B45]/80">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.5, ease: LUXURY_EASE }}
              className="space-y-5"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReserve();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B77B45] py-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#151311] transition-colors hover:bg-[#D8C3A5]"
              >
                Reserve a Table
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <p className="text-center text-[11px] uppercase tracking-[0.24em] text-[#D8C3A5]/55">
                Daily · 08:00 AM — 11:00 PM (Sample)
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
