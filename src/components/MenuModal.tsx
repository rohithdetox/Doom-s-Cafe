import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Coffee, MapPin, Thermometer, ArrowUpRight } from 'lucide-react';
import type { MenuItem } from '../types';
import { LUXURY_EASE } from '../animations/variants';

interface MenuModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onReserveForDrink: (drinkName: string) => void;
}

export function MenuModal({ item, onClose, onReserveForDrink }: MenuModalProps) {
  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0d0a08]/85 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="menu-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-sm border border-[#D8C3A5]/20 bg-[#1c1512] shadow-2xl md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drink details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#D8C3A5]/25 bg-[#151311]/80 text-[#F5EBDD] backdrop-blur-md transition-colors hover:border-[#B77B45] hover:text-[#B77B45]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Photo */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24150F] md:col-span-5 md:aspect-auto">
              <img
                src={item.image}
                alt={item.imageAlt}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1c1512] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#1c1512]/50"
              />
            </div>

            {/* Right Narrative */}
            <div className="flex flex-col justify-between p-7 sm:p-9 md:col-span-7">
              <div>
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#B77B45]">
                  <span>{item.category}</span>
                  <span>·</span>
                  <span>{item.sizeMl} ml</span>
                </div>

                <h3
                  id="menu-modal-title"
                  className="mt-2 font-serif text-3xl font-medium text-[#F5EBDD] sm:text-4xl"
                >
                  {item.name}
                </h3>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-serif text-3xl text-[#B77B45]">₹{item.priceInr}</span>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5]/65">
                    Sample Placeholder Price
                  </span>
                </div>

                <p className="mt-5 text-sm font-light leading-7 text-[#D8C3A5]/85">
                  {item.story}
                </p>

                {/* Tasting Notes */}
                <div className="mt-6">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#D8C3A5]/60">
                    Tasting Notes
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {item.tastingNotes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-[#B77B45]/40 bg-[#24150F] px-3.5 py-1 text-xs text-[#F5EBDD]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Spec Strip */}
                <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#D8C3A5]/15 pt-5 text-xs text-[#D8C3A5]/80">
                  <div className="flex flex-col gap-1">
                    <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#B77B45]">
                      <MapPin className="h-3 w-3" aria-hidden="true" /> Origin
                    </span>
                    <span className="text-[#F5EBDD]">{item.origin}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#B77B45]">
                      <Thermometer className="h-3 w-3" aria-hidden="true" /> Serve
                    </span>
                    <span className="text-[#F5EBDD]">{item.temperature}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#B77B45]">
                      <Coffee className="h-3 w-3" aria-hidden="true" /> Roast
                    </span>
                    <span className="flex items-center gap-1 pt-0.5">
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <span
                          key={dot}
                          className={`h-2 w-2 rounded-full ${
                            dot <= item.roastLevel ? 'bg-[#B77B45]' : 'bg-[#D8C3A5]/20'
                          }`}
                        />
                      ))}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onReserveForDrink(item.name)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B77B45] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#151311] transition-colors hover:bg-[#F5EBDD]"
                >
                  Reserve a Table to Taste
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
