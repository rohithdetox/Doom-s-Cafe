import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LUXURY_EASE } from '../animations/variants';

interface PreloaderProps {
  onComplete: () => void;
  skipAnimation?: boolean;
}

export function Preloader({ onComplete, skipAnimation = false }: PreloaderProps) {
  const [count, setCount] = useState(skipAnimation ? 100 : 0);
  const [isDone, setIsDone] = useState(skipAnimation);

  useEffect(() => {
    if (skipAnimation) {
      onComplete();
      return;
    }

    const duration = 1250;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const linear = Math.min(elapsed / duration, 1);
      // Smooth ease-out curve for the percentage counter
      const eased = 1 - Math.pow(1 - linear, 3);
      setCount(Math.round(eased * 100));

      if (linear < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setIsDone(true);
          onComplete();
        }, 260);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [onComplete, skipAnimation]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.9, ease: LUXURY_EASE } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#151311] text-[#F5EBDD]"
          aria-label="Loading Doom's Cafe"
        >
          <div className="relative flex flex-col items-center gap-7 px-6">
            {/* Minimalist animated coffee bean emblem */}
            <motion.svg
              width="58"
              height="58"
              viewBox="0 0 64 64"
              fill="none"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: LUXURY_EASE }}
              aria-hidden="true"
            >
              <motion.circle
                cx="32"
                cy="32"
                r="26"
                stroke="#B77B45"
                strokeWidth="1.2"
                strokeOpacity="0.6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, ease: LUXURY_EASE }}
              />
              <motion.path
                d="M32 14C22 22 42 42 32 50"
                stroke="#F5EBDD"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, delay: 0.15, ease: LUXURY_EASE }}
              />
              <circle cx="32" cy="32" r="21" stroke="#D8C3A5" strokeWidth="0.6" strokeOpacity="0.25" />
            </motion.svg>

            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
                className="font-serif text-3xl tracking-[0.26em] text-[#F5EBDD] sm:text-4xl"
              >
                DOOM&apos;S CAFE
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.65 }}
                transition={{ duration: 0.7, delay: 0.28 }}
                className="mt-2 text-[11px] uppercase tracking-[0.36em] text-[#D8C3A5]"
              >
                Brewing Atmosphere
              </motion.p>
            </div>

            {/* Thin progress bar + percentage */}
            <div className="mt-2 flex w-56 flex-col items-center gap-3">
              <div className="h-px w-full overflow-hidden bg-[#D8C3A5]/15">
                <motion.div
                  className="h-full origin-left bg-gradient-to-r from-[#B77B45] via-[#D8C3A5] to-[#B77B45]"
                  style={{ scaleX: count / 100 }}
                />
              </div>
              <span className="font-serif text-sm tracking-[0.25em] text-[#B77B45]">
                {String(count).padStart(3, '0')}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
