import type { Variants, Transition } from 'framer-motion';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const smoothTransition: Transition = {
  duration: 0.85,
  ease: LUXURY_EASE,
};

export const fadeUpVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 36,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const fadeInVariant: Variants = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({
    opacity: 1,
    transition: {
      duration: 0.75,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const clipRevealVariant: Variants = {
  hidden: {
    clipPath: 'inset(14% 0% 0% 0%)',
    opacity: 0,
    scale: 1.06,
  },
  visible: (delay = 0) => ({
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.15,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.08,
    },
  },
};

export const lineRevealVariant: Variants = {
  hidden: {
    y: '115%',
    opacity: 0,
  },
  visible: (delay = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.95,
      delay,
      ease: LUXURY_EASE,
    },
  }),
};

export const VIEWPORT_ONCE = { once: true, amount: 0.2 as const };
