import { useEffect, useRef, useState } from 'react';
import { useReducedMotionPref } from '../hooks/useReducedMotionPref';

export function CustomCursor() {
  const prefersReduced = useReducedMotionPref();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (prefersReduced) return;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
      }
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest('a, button, [role="button"], [data-cursor]');
      if (interactive) {
        setHovered(true);
        const customLabel = interactive.getAttribute('data-cursor') ?? '';
        setLabel(customLabel);
      } else {
        setHovered(false);
        setLabel('');
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120] h-1.5 w-1.5 rounded-full bg-[#B77B45] transition-opacity duration-200"
        style={{ opacity: hovered ? 0 : 1 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[119] flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-300 ${
          hovered
            ? label
              ? 'h-16 w-16 border-[#B77B45] bg-[#24150F]/85 backdrop-blur-sm'
              : 'h-12 w-12 border-[#B77B45]/90 bg-[#B77B45]/10'
            : 'h-8 w-8 border-[#D8C3A5]/45 bg-transparent'
        }`}
      >
        {hovered && label && (
          <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#F5EBDD]">
            {label}
          </span>
        )}
      </div>
    </>
  );
}
