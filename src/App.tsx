import { useCallback, useState } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import type { MenuItem } from './types';
import { useReducedMotionPref } from './hooks/useReducedMotionPref';
import { useScrollProgress } from './hooks/useScrollProgress';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { MenuModal } from './components/MenuModal';
import { Experience } from './components/Experience';
import { Features } from './components/Features';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { ReservationModal } from './components/ReservationModal';
import { Footer } from './components/Footer';

export function App() {
  const prefersReduced = useReducedMotionPref();
  const { progress, scrolled } = useScrollProgress();

  const [isReady, setIsReady] = useState(prefersReduced);
  const [selectedDrink, setSelectedDrink] = useState<MenuItem | null>(null);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [reserveDrinkNote, setReserveDrinkNote] = useState<string | undefined>(undefined);

  const handlePreloaderComplete = useCallback(() => {
    setIsReady(true);
  }, []);

  const openReserve = useCallback((drinkName?: string) => {
    setReserveDrinkNote(drinkName);
    setSelectedDrink(null);
    setReserveOpen(true);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#151311] text-[#F5EBDD]">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#B77B45] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.2em] focus:text-[#151311]"
        >
          Skip to main content
        </a>

        {/* Subtle film grain texture */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Entrance Preloader */}
        <Preloader onComplete={handlePreloaderComplete} skipAnimation={prefersReduced} />

        {/* Custom Desktop Cursor */}
        <CustomCursor />

        {/* Scroll Progress Hairline */}
        <ScrollProgress progress={progress} />

        {/* Sticky Navigation */}
        <Navbar scrolled={scrolled} onOpenReserve={() => openReserve()} />

        {/* Main Sections */}
        <main id="main-content">
          <Hero ready={isReady} />
          <About />
          <Menu onSelectItem={(item) => setSelectedDrink(item)} />
          <Experience />
          <Features />
          <Testimonials />
          <Gallery />
          <Contact />
        </main>

        <Footer onOpenReserve={() => openReserve()} />

        {/* Floating Quick Back-To-Top Button */}
        <AnimatePresence>
          {progress > 0.2 && (
            <motion.button
              type="button"
              onClick={scrollToTop}
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              aria-label="Scroll back to top"
              className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#B77B45]/55 bg-[#24150F]/90 text-[#F5EBDD] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md transition-colors hover:bg-[#B77B45] hover:text-[#151311]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Interactive Modals */}
        <MenuModal
          item={selectedDrink}
          onClose={() => setSelectedDrink(null)}
          onReserveForDrink={(name) => openReserve(name)}
        />
        <ReservationModal
          open={reserveOpen}
          initialDrink={reserveDrinkNote}
          onClose={() => setReserveOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
