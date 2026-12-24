import { motion } from 'framer-motion';

interface ScrollProgressProps {
  progress: number;
}

export function ScrollProgress({ progress }: ScrollProgressProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] bg-[#D8C3A5]/10"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#493023] via-[#B77B45] to-[#F5EBDD]"
        style={{ scaleX: progress }}
      />
    </div>
  );
}
