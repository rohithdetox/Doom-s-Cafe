import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/testimonials';
import { VIEWPORT_ONCE, fadeUpVariant, lineRevealVariant } from '../animations/variants';

export function Testimonials() {
  return (
    <section
      className="relative overflow-hidden bg-[#1a1410] py-28 sm:py-36"
      aria-labelledby="testimonials-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#B77B45]/8 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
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
              <span>Guest Reflections</span>
            </motion.div>

            <h2
              id="testimonials-heading"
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
                  LOVE IN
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
                  EVERY SIP.
                </motion.span>
              </span>
            </h2>
          </div>

          <motion.p
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.25}
            className="max-w-sm text-left text-[11px] uppercase tracking-[0.2em] text-[#D8C3A5]/65 lg:text-right"
          >
            * Fictional sample testimonials crafted for demonstration purposes only
          </motion.p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((review, idx) => (
            <motion.figure
              key={review.id}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0.14 + idx * 0.12}
              className="card-luxury group relative flex flex-col justify-between rounded-sm p-8 sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-[#B77B45] text-[#B77B45]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote
                    className="h-6 w-6 text-[#B77B45]/30 transition-colors duration-300 group-hover:text-[#B77B45]/60"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="mt-7 font-serif text-xl font-normal leading-relaxed text-[#F5EBDD]/95">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-8 border-t border-[#D8C3A5]/15 pt-5">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-serif text-lg font-medium text-[#F5EBDD]">{review.name}</p>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#B77B45]">
                    {review.favoriteDrink}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#D8C3A5]/65">{review.role}</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#D8C3A5]/45">
                  {review.visitContext}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
