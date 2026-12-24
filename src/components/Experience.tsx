import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import expPourOverImg from '../assets/exp-pour-over.jpg';
import expInteriorImg from '../assets/exp-interior.jpg';
import { EXPERIENCE_STEPS } from '../data/experience';
import {
  VIEWPORT_ONCE,
  clipRevealVariant,
  fadeUpVariant,
  lineRevealVariant,
} from '../animations/variants';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgBannerRef = useRef<HTMLImageElement>(null);
  const sideImgRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (bgBannerRef.current) {
        gsap.to(bgBannerRef.current, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (sideImgRef.current) {
        gsap.to(sideImgRef.current, {
          y: -26,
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
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#24150F]"
      aria-labelledby="experience-heading"
    >
      {/* Top Full-Bleed Atmospheric Parallax Banner */}
      <div className="relative h-[68vh] min-h-[460px] w-full overflow-hidden">
        <img
          ref={bgBannerRef}
          src={expPourOverImg}
          alt="Barista pouring hot water from a gooseneck kettle during a slow Chemex pour-over ritual"
          loading="lazy"
          className="absolute -top-[10%] left-0 h-[122%] w-full object-cover object-center will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#151311]/75 via-[#24150F]/45 to-[#24150F]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#151311]/80 via-transparent to-[#151311]/45"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-16 lg:px-10">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0}
            className="mb-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.34em] text-[#D8C3A5]"
          >
            <span className="h-px w-10 bg-[#B77B45]" aria-hidden="true" />
            <span>The Ritual</span>
          </motion.div>

          <h2
            id="experience-heading"
            className="max-w-4xl font-serif text-[clamp(2.6rem,5.8vw,5.4rem)] font-medium leading-[0.96] tracking-[-0.015em] text-[#F5EBDD]"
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
                THE ART OF
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block italic text-[#D8C3A5]"
                variants={lineRevealVariant}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                custom={0.22}
              >
                SLOWING DOWN.
              </motion.span>
            </span>
          </h2>
        </div>
      </div>

      {/* Editorial Interior & 3-Step Brewing Ritual */}
      <div className="relative mx-auto max-w-7xl px-6 pb-28 pt-12 lg:px-10 lg:pb-36">
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          {/* Left: Narrative + 3-Step Ritual */}
          <div className="lg:col-span-6">
            <motion.p
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.1}
              className="font-serif text-2xl leading-relaxed text-[#F5EBDD] sm:text-3xl"
            >
              Unrushed warmth meets deliberate extraction. Here, time softens to the steady drip
              of a Chemex carafe and low amber light.
            </motion.p>

            <motion.p
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.2}
              className="mt-5 max-w-xl text-[15px] font-light leading-7 text-[#D8C3A5]/80"
            >
              We designed Doom&apos;s Cafe for quiet mornings, golden-hour reading, and late
              conversations that stretch past the last sip—where sound, scent, and temperature are
              calibrated like a slow film.
            </motion.p>

            <div className="mt-12 space-y-6">
              {EXPERIENCE_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  custom={0.16 + idx * 0.1}
                  className="group grid grid-cols-[3rem_1fr_auto] items-start gap-4 border-b border-[#D8C3A5]/15 pb-6 transition-colors hover:border-[#B77B45]/50"
                >
                  <span className="font-serif text-2xl italic text-[#B77B45]">{item.step}</span>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#F5EBDD] transition-colors group-hover:text-[#D8C3A5]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-light leading-relaxed text-[#D8C3A5]/75">
                      {item.description}
                    </p>
                  </div>
                  <span className="whitespace-nowrap rounded-full border border-[#B77B45]/35 bg-[#151311]/55 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#D8C3A5]">
                    {item.metric}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Atmospheric Interior Visual */}
          <div ref={sideImgRef} className="relative lg:col-span-6 lg:pl-6">
            <motion.div
              variants={clipRevealVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.18}
              className="group relative overflow-hidden rounded-sm border border-[#D8C3A5]/15 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.85)]"
            >
              <div className="aspect-[16/11] w-full overflow-hidden">
                <img
                  src={expInteriorImg}
                  alt="Warm moody cafe interior with glowing pendant lights and dark chalkboard menu wall"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#B77B45]">
                    Interior Atmosphere
                  </p>
                  <p className="font-serif text-xl text-[#F5EBDD]">Warm Shadows &amp; Amber Glow</p>
                </div>
                <span className="rounded-full border border-[#D8C3A5]/30 bg-[#151311]/70 px-3 py-1 text-[9px] uppercase tracking-[0.22em] text-[#D8C3A5] backdrop-blur-sm">
                  Dine In
                </span>
              </div>
            </motion.div>

            {/* Decorative offset hairline frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-4 -z-10 hidden h-full w-[calc(100%-1.5rem)] rounded-sm border border-[#B77B45]/25 lg:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
