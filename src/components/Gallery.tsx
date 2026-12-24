import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Expand, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import {
  LUXURY_EASE,
  VIEWPORT_ONCE,
  clipRevealVariant,
  fadeUpVariant,
  lineRevealVariant,
} from '../animations/variants';

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_ITEMS.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#151311] py-28 sm:py-36"
      aria-labelledby="gallery-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B77B45]/35 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0}
              className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.34em] text-[#B77B45]"
            >
              <span className="h-px w-10 bg-[#B77B45]/70" aria-hidden="true" />
              <span>Visual Journal</span>
            </motion.div>

            <h2
              id="gallery-heading"
              className="font-serif text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[1.0] text-[#F5EBDD]"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  variants={lineRevealVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  custom={0.08}
                >
                  MOMENTS IN
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block italic text-[#D8C3A5]"
                  variants={lineRevealVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  custom={0.2}
                >
                  SHADOW &amp; CREMA.
                </motion.span>
              </span>
            </h2>
          </div>

          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.24}
            className="max-w-sm text-sm font-light leading-relaxed text-[#D8C3A5]/78 lg:text-right"
          >
            Select any frame to step closer into the roastery, pastries, and evening warmth of
            Doom&apos;s Cafe.
          </motion.p>
        </div>

        {/* Asymmetrical Masonry-Style Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-12 md:auto-rows-[240px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              data-cursor="View"
              variants={clipRevealVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.06 * idx}
              aria-label={`Open gallery image: ${item.title}`}
              className={`group relative overflow-hidden rounded-sm border border-[#D8C3A5]/15 bg-[#24150F] text-left focus-visible:outline-[#B77B45] ${
                item.spanClass ?? 'md:col-span-4'
              } h-72 sm:h-80 md:h-full`}
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#151311]/90 via-[#151311]/25 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-95" />

              <div className="absolute right-4 top-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-[#D8C3A5]/35 bg-[#151311]/70 text-[#F5EBDD] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                <p className="text-[9px] uppercase tracking-[0.28em] text-[#B77B45]">
                  {item.category}
                </p>
                <p className="mt-1 font-serif text-xl text-[#F5EBDD]">{item.title}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0d0a08]/92 p-4 backdrop-blur-xl sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C3A5]/30 bg-[#151311]/80 text-[#F5EBDD] transition-colors hover:border-[#B77B45] hover:text-[#B77B45]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
              }}
              aria-label="Previous gallery image"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8C3A5]/25 bg-[#151311]/80 text-[#F5EBDD] transition-colors hover:border-[#B77B45] hover:text-[#B77B45] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length);
              }}
              aria-label="Next gallery image"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8C3A5]/25 bg-[#151311]/80 text-[#F5EBDD] transition-colors hover:border-[#B77B45] hover:text-[#B77B45] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] max-w-4xl flex-col items-center gap-5"
            >
              <img
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className="max-h-[70vh] w-auto rounded-sm border border-[#D8C3A5]/20 object-contain shadow-2xl"
              />
              <div className="max-w-xl text-center">
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#B77B45]">
                  {activeItem.category} · {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(GALLERY_ITEMS.length).padStart(2, '0')}
                </p>
                <h3 className="mt-1 font-serif text-2xl text-[#F5EBDD]">{activeItem.title}</h3>
                <p className="mt-1.5 text-sm font-light text-[#D8C3A5]/80">{activeItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
