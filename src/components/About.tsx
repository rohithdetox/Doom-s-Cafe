import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutBeansImg from '../assets/about-beans.jpg';
import aboutHandsImg from '../assets/about-hands.jpg';
import { BRAND_STATS } from '../data/experience';
import {
  VIEWPORT_ONCE,
  clipRevealVariant,
  fadeUpVariant,
  lineRevealVariant,
} from '../animations/variants';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

function AnimatedCounter({
  value,
  suffix,
  prefersReduced,
}: {
  value: number;
  suffix: string;
  prefersReduced: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      if (prefersReduced) setDisplay(value);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgMainRef = useRef<HTMLDivElement>(null);
  const imgFloatRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (imgMainRef.current) {
        gsap.to(imgMainRef.current, {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (imgFloatRef.current) {
        gsap.to(imgFloatRef.current, {
          y: 36,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (watermarkRef.current) {
        gsap.to(watermarkRef.current, {
          xPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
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
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#191411] py-28 sm:py-36 lg:py-44"
      aria-labelledby="about-heading"
    >
      {/* Subtle top divider gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B77B45]/40 to-transparent"
      />

      {/* Oversized decorative scrolling serif watermark */}
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-16 select-none whitespace-nowrap font-serif text-[clamp(6rem,18vw,16rem)] font-medium leading-none tracking-[0.06em] text-[#F5EBDD]/[0.025]"
      >
        SLOW ROAST · CRAFT · RITUAL
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Asymmetric Editorial Image Composition */}
          <div className="relative lg:col-span-6">
            <div ref={imgMainRef} className="relative z-10 w-[86%] sm:w-[78%] lg:w-[84%]">
              <motion.div
                variants={clipRevealVariant}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                custom={0.05}
                className="group relative overflow-hidden rounded-sm border border-[#D8C3A5]/15 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.85)]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={aboutBeansImg}
                    alt="Antique brushed brass scoop holding dark roasted specialty coffee beans on charred oak"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/55 via-transparent to-transparent"
                />
              </motion.div>

              {/* Editorial caption badge */}
              <motion.div
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                custom={0.35}
                className="mt-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#D8C3A5]/70"
              >
                <span className="h-px w-8 bg-[#B77B45]" aria-hidden="true" />
                <span>Fig. 01 — Single-Origin Dark Roast</span>
              </motion.div>
            </div>

            {/* Overlapping secondary floating image */}
            <div
              ref={imgFloatRef}
              className="relative z-20 -mt-28 ml-auto w-[58%] sm:-mt-40 sm:w-[50%] lg:-mr-6 lg:-mt-44 lg:w-[54%]"
            >
              <motion.div
                variants={clipRevealVariant}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                custom={0.28}
                className="group overflow-hidden rounded-sm border-2 border-[#191411] shadow-[0_28px_60px_-20px_rgba(0,0,0,0.9)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={aboutHandsImg}
                    alt="Three hands clinking warm latte art cups and dark iced coffee over a wooden cafe table"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </div>
              </motion.div>
            </div>

            {/* Floating quote chip */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.45}
              className="absolute -left-2 bottom-10 z-30 hidden max-w-[14rem] rounded-sm border border-[#B77B45]/35 bg-[#24150F]/92 p-5 shadow-2xl backdrop-blur-md sm:block lg:-left-6"
            >
              <p className="font-serif text-lg italic leading-snug text-[#F5EBDD]">
                &ldquo;Darkness gives warmth its contrast.&rdquo;
              </p>
              <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-[#B77B45]">
                — Doom&apos;s Roast Philosophy
              </p>
            </motion.div>
          </div>

          {/* Right column: Editorial Narrative */}
          <div className="lg:col-span-6 lg:pl-8">
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0}
              className="mb-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#B77B45]"
            >
              <span className="h-px w-10 bg-[#B77B45]/70" aria-hidden="true" />
              <span>Our Story</span>
            </motion.div>

            <h2
              id="about-heading"
              className="font-serif text-[clamp(2.4rem,4.8vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.015em] text-[#F5EBDD]"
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
                  MORE THAN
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
                  JUST COFFEE.
                </motion.span>
              </span>
            </h2>

            <motion.p
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.28}
              className="mt-8 font-serif text-2xl font-normal leading-relaxed text-[#F5EBDD]/95 sm:text-[1.6rem]"
            >
              At Doom&apos;s Cafe, coffee is more than a daily ritual. It&apos;s an experience built
              around rich flavours, carefully selected beans, warm conversations, and unforgettable
              moments.
            </motion.p>

            <motion.p
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.38}
              className="mt-6 max-w-xl text-[15px] font-light leading-7 text-[#D8C3A5]/80"
            >
              Conceived as a quiet refuge from bright screens and hurried mornings, every detail
              of our fictional flagship blends shadow and glow—charred walnut counters, handmade
              stoneware, and small-batch roasts tuned for lingering cocoa and toasted caramel
              depth.
            </motion.p>

            {/* Animated Counters */}
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.48}
              className="mt-12 grid grid-cols-3 gap-6 border-t border-[#D8C3A5]/15 pt-8"
            >
              {BRAND_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-3xl font-medium text-[#B77B45] sm:text-4xl">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      prefersReduced={prefersReduced}
                    />
                  </p>
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-[#D8C3A5]/70 sm:text-[11px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
