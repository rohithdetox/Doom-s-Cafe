import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';
import { LUXURY_EASE, lineRevealVariant } from '../animations/variants';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 18,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: -12,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#151311]"
      aria-label="Doom's Cafe Hero"
    >
      {/* Background image with GSAP parallax + subtle ambient breathing scale */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 -top-6 h-[112%] w-full will-change-transform"
      >
        <motion.img
          src={heroBg}
          alt="Rich dark espresso pouring into a matte charcoal ceramic cup on walnut wood"
          className="h-full w-full object-cover object-[72%_center] sm:object-[68%_center]"
          initial={prefersReduced ? false : { scale: 1.09, opacity: 0.6 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.8, ease: LUXURY_EASE }}
          fetchPriority="high"
        />
      </div>

      {/* Layered cinematic gradients for typography contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#151311] via-[#151311]/78 to-[#151311]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311] via-transparent to-[#151311]/60"
      />

      {/* Ambient warm radial glow & floating decorative elements */}
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute right-[24%] top-[24%] h-72 w-72 rounded-full bg-[#B77B45]/12 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="animate-steam pointer-events-none absolute bottom-[36%] right-[28%] hidden h-44 w-12 rounded-full bg-gradient-to-t from-transparent via-[#F5EBDD]/20 to-transparent blur-xl lg:block"
      />
      <div
        aria-hidden="true"
        className="animate-steam-delayed pointer-events-none absolute bottom-[38%] right-[25%] hidden h-36 w-10 rounded-full bg-gradient-to-t from-transparent via-[#D8C3A5]/15 to-transparent blur-xl lg:block"
      />

      {/* Decorative rotating emblem ring */}
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -right-24 top-1/4 hidden h-[26rem] w-[26rem] rounded-full border border-[#D8C3A5]/8 xl:block"
      />

      {/* Vertical side editorial label */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 0.55 } : { opacity: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        aria-hidden="true"
        className="writing-vertical pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-[#D8C3A5] lg:flex"
      >
        <span>Est. Fictional Sanctuary</span>
        <span className="h-12 w-px bg-[#B77B45]/50" />
        <span>Small Batch Roast</span>
      </motion.div>

      {/* Main Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-32 will-change-transform lg:px-10"
      >
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-[#B77B45]/35 bg-[#24150F]/65 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#B77B45]" aria-hidden="true" />
            <span className="text-[10px] font-medium uppercase tracking-[0.34em] text-[#D8C3A5]">
              Doom&apos;s Cafe · Artisan Roastery
            </span>
          </motion.div>

          {/* Masked Cinematic Display Heading */}
          <h1 className="font-serif text-[clamp(2.85rem,7.2vw,6.2rem)] font-medium leading-[0.94] tracking-[-0.02em] text-[#F5EBDD]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                variants={lineRevealVariant}
                initial="hidden"
                animate={ready ? 'visible' : 'hidden'}
                custom={0.18}
              >
                A LITTLE DARK.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block italic text-caramel-shimmer"
                variants={lineRevealVariant}
                initial="hidden"
                animate={ready ? 'visible' : 'hidden'}
                custom={0.34}
              >
                A LOT OF FLAVOUR.
              </motion.span>
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.85, delay: 0.52, ease: LUXURY_EASE }}
            className="mt-7 max-w-xl text-base font-light leading-relaxed tracking-wide text-[#D8C3A5]/90 sm:text-lg"
          >
            Where every cup tells a story. Step inside a sanctuary of slow-roasted arabica,
            velvety crema, and warm evening quiet.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.85, delay: 0.68, ease: LUXURY_EASE }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <MagneticButton
              href="#menu"
              cursorLabel="Menu"
              className="group inline-flex items-center gap-3 rounded-full bg-[#B77B45] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#151311] shadow-[0_18px_40px_-14px_rgba(183,123,69,0.55)] transition-all duration-300 hover:bg-[#F5EBDD]"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              href="#about"
              cursorLabel="Story"
              className="group inline-flex items-center gap-3 rounded-full border border-[#D8C3A5]/35 bg-[#24150F]/45 px-8 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#F5EBDD] backdrop-blur-sm transition-all duration-300 hover:border-[#B77B45] hover:bg-[#24150F]/85"
            >
              <span>Discover Our Story</span>
            </MagneticButton>
          </motion.div>

          {/* Subtle bottom meta strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.9, duration: 0.9 }}
            className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#D8C3A5]/15 pt-6 text-[11px] uppercase tracking-[0.24em] text-[#D8C3A5]/70"
          >
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B77B45]" aria-hidden="true" />
              Single-Origin Roasts
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B77B45]" aria-hidden="true" />
              Slow Pour-Over Bar
            </span>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B77B45]" aria-hidden="true" />
              Concept Demo Website
            </span>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to our story"
        initial={{ opacity: 0, y: 12 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ delay: 1.05, duration: 0.8 }}
        className="group absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2.5 text-[#D8C3A5]/70 transition-colors hover:text-[#F5EBDD]"
      >
        <span className="text-[9px] uppercase tracking-[0.38em]">Scroll</span>
        <span className="relative flex h-12 w-6 items-start justify-center rounded-full border border-[#D8C3A5]/30 p-1.5 transition-colors group-hover:border-[#B77B45]">
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 18, 0], opacity: [1, 0.25, 1] }}
            transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
            className="h-2 w-1 rounded-full bg-[#B77B45]"
          />
        </span>
        <ArrowDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-y-1" />
      </motion.a>
    </section>
  );
}
