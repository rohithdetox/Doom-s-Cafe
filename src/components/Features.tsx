import { motion } from 'framer-motion';
import { Coffee, Flame, Armchair } from 'lucide-react';
import { FEATURES } from '../data/experience';
import type { FeatureItem } from '../types';
import { VIEWPORT_ONCE, fadeUpVariant, lineRevealVariant } from '../animations/variants';

function FeatureIcon({ name }: { name: FeatureItem['iconName'] }) {
  const cls = 'h-6 w-6 text-[#B77B45] transition-transform duration-500 group-hover:scale-110';
  switch (name) {
    case 'bean':
      return <Coffee className={cls} aria-hidden="true" />;
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
    case 'armchair':
      return <Armchair className={cls} aria-hidden="true" />;
  }
}

export function Features() {
  return (
    <section
      className="relative overflow-hidden bg-[#151311] py-28 sm:py-36"
      aria-labelledby="features-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B77B45]/35 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0}
            className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.34em] text-[#B77B45]"
          >
            <span className="h-px w-8 bg-[#B77B45]/70" aria-hidden="true" />
            <span>Why Doom&apos;s Cafe</span>
            <span className="h-px w-8 bg-[#B77B45]/70" aria-hidden="true" />
          </motion.div>

          <h2
            id="features-heading"
            className="font-serif text-[clamp(2.2rem,4.5vw,3.9rem)] font-medium leading-[1.04] text-[#F5EBDD]"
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
                THREE PILLARS OF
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
                OUR SANCTUARY.
              </motion.span>
            </span>
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {FEATURES.map((feature, idx) => (
            <motion.article
              key={feature.id}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.14 + idx * 0.12}
              className="card-luxury group relative flex flex-col justify-between overflow-hidden rounded-sm p-8 sm:p-10 hover:-translate-y-2"
            >
              {/* Subtle top caramel shimmer border on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#B77B45] via-[#F5EBDD] to-[#B77B45] transition-transform duration-500 ease-out group-hover:scale-x-100"
              />

              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B77B45]/40 bg-[#24150F] transition-colors duration-500 group-hover:border-[#B77B45] group-hover:bg-[#493023]/60">
                    <FeatureIcon name={feature.iconName} />
                  </div>
                  <span className="font-serif text-3xl font-light text-[#D8C3A5]/25 transition-colors duration-500 group-hover:text-[#B77B45]/60">
                    {feature.number}
                  </span>
                </div>

                <p className="mt-8 text-[10px] uppercase tracking-[0.28em] text-[#B77B45]">
                  {feature.subtitle}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#F5EBDD] sm:text-[1.7rem]">
                  {feature.title}
                </h3>
                <p className="mt-4 text-sm font-light leading-7 text-[#D8C3A5]/78">
                  {feature.description}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-[#D8C3A5]/12 pt-5 text-[10px] uppercase tracking-[0.22em] text-[#D8C3A5]/70">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B77B45]" aria-hidden="true" />
                <span>{feature.detail}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
