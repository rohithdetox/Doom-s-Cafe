import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Flame, Snowflake } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import type { MenuCategory, MenuItem } from '../types';
import {
  LUXURY_EASE,
  VIEWPORT_ONCE,
  fadeUpVariant,
  lineRevealVariant,
} from '../animations/variants';

interface MenuProps {
  onSelectItem: (item: MenuItem) => void;
}

export function Menu({ onSelectItem }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[#151311] py-28 sm:py-36"
      aria-labelledby="menu-heading"
    >
      {/* Subtle warm radial glow behind the menu */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[72rem] -translate-x-1/2 rounded-full bg-[#493023]/22 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              custom={0}
              className="mb-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#B77B45]"
            >
              <span className="h-px w-10 bg-[#B77B45]/70" aria-hidden="true" />
              <span>Signature Menu</span>
            </motion.div>

            <h2
              id="menu-heading"
              className="font-serif text-[clamp(2.5rem,5vw,4.6rem)] font-medium leading-[1.0] tracking-[-0.015em] text-[#F5EBDD]"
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
                  BREWED TO
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block italic text-[#B77B45]"
                  variants={lineRevealVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  custom={0.2}
                >
                  PERFECTION.
                </motion.span>
              </span>
            </h2>
          </div>

          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.25}
            className="max-w-sm space-y-2 text-left lg:text-right"
          >
            <p className="text-sm font-light leading-relaxed text-[#D8C3A5]/80">
              Six signature pours crafted for balance, depth, and unmistakable crema.
            </p>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#B77B45]/85">
              * All prices shown in INR are sample placeholder prices
            </p>
          </motion.div>
        </div>

        {/* Category Filter Tabs */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          custom={0.22}
          role="tablist"
          aria-label="Filter menu by category"
          className="mt-12 flex flex-wrap items-center gap-3 border-b border-[#D8C3A5]/15 pb-6"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isActive ? 'text-[#151311]' : 'text-[#D8C3A5]/75 hover:text-[#F5EBDD]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menuFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#B77B45]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Menu Card Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: LUXURY_EASE }}
                className="card-luxury group relative flex h-full flex-col overflow-hidden rounded-sm hover:-translate-y-1.5"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#24150F]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151311] via-[#151311]/15 to-transparent opacity-80"
                  />

                  {/* Top Corner Badges */}
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                    {item.badge ? (
                      <span className="rounded-full border border-[#B77B45]/50 bg-[#151311]/75 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.22em] text-[#F5EBDD] backdrop-blur-md">
                        {item.badge}
                      </span>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#D8C3A5]/25 bg-[#151311]/75 px-2.5 py-1 text-[9px] uppercase tracking-[0.18em] text-[#D8C3A5] backdrop-blur-md">
                      {item.temperature === 'Iced' ? (
                        <Snowflake className="h-2.5 w-2.5 text-[#B77B45]" aria-hidden="true" />
                      ) : (
                        <Flame className="h-2.5 w-2.5 text-[#B77B45]" aria-hidden="true" />
                      )}
                      {item.temperature}
                    </span>
                  </div>

                  {/* Sample Price Pill floating on bottom-left of image */}
                  <div className="absolute bottom-3 left-4 flex items-baseline gap-1.5">
                    <span className="font-serif text-2xl font-medium text-[#F5EBDD]">
                      ₹{item.priceInr}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.22em] text-[#D8C3A5]/70">
                      Sample
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-2xl font-medium text-[#F5EBDD] transition-colors duration-300 group-hover:text-[#D8C3A5]">
                      {item.name}
                    </h3>
                    {/* Roast intensity indicator */}
                    <div
                      className="mt-2 flex items-center gap-1"
                      title={`Roast intensity: ${item.roastLevel} of 5`}
                      aria-label={`Roast intensity ${item.roastLevel} out of 5`}
                    >
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <span
                          key={dot}
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            dot <= item.roastLevel ? 'bg-[#B77B45]' : 'bg-[#D8C3A5]/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="mt-3 flex-1 text-sm font-light leading-relaxed text-[#D8C3A5]/78">
                    {item.shortDescription}
                  </p>

                  {/* Tasting note tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.tastingNotes.slice(0, 2).map((note) => (
                      <span
                        key={note}
                        className="rounded-sm border border-[#D8C3A5]/15 bg-[#24150F]/70 px-2.5 py-1 text-[10px] tracking-wide text-[#D8C3A5]/85"
                      >
                        {note}
                      </span>
                    ))}
                  </div>

                  {/* Interactive Button */}
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    data-cursor="Notes"
                    className="mt-6 flex w-full items-center justify-between border-t border-[#D8C3A5]/12 pt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F5EBDD] transition-colors duration-300 hover:text-[#B77B45]"
                  >
                    <span>Explore Tasting Notes</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D8C3A5]/25 transition-all duration-300 group-hover:border-[#B77B45] group-hover:bg-[#B77B45] group-hover:text-[#151311]">
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
