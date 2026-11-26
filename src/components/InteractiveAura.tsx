import React, { useEffect, useRef } from 'react';

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  color: string;
}

const AMBIENT_PARTICLES: ParticleSpec[] = [
  { id: 1, left: '8%', top: '14%', size: 3, delay: '0s', duration: '9s', color: 'rgba(56, 189, 248, 0.55)' },
  { id: 2, left: '19%', top: '34%', size: 2.5, delay: '1.6s', duration: '11s', color: 'rgba(96, 165, 250, 0.48)' },
  { id: 3, left: '31%', top: '18%', size: 2, delay: '3.1s', duration: '10s', color: 'rgba(251, 191, 36, 0.42)' },
  { id: 4, left: '44%', top: '62%', size: 2.5, delay: '0.9s', duration: '12s', color: 'rgba(56, 189, 248, 0.42)' },
  { id: 5, left: '58%', top: '26%', size: 3, delay: '2.4s', duration: '9.5s', color: 'rgba(129, 140, 248, 0.48)' },
  { id: 6, left: '72%', top: '15%', size: 2, delay: '4.0s', duration: '11.5s', color: 'rgba(56, 189, 248, 0.5)' },
  { id: 7, left: '86%', top: '32%', size: 3, delay: '1.1s', duration: '10.2s', color: 'rgba(251, 191, 36, 0.38)' },
  { id: 8, left: '91%', top: '68%', size: 2.5, delay: '2.9s', duration: '12.4s', color: 'rgba(56, 189, 248, 0.45)' },
  { id: 9, left: '14%', top: '76%', size: 2, delay: '3.6s', duration: '10.8s', color: 'rgba(96, 165, 250, 0.42)' },
  { id: 10, left: '66%', top: '82%', size: 2.5, delay: '0.5s', duration: '11.2s', color: 'rgba(56, 189, 248, 0.42)' },
  { id: 11, left: '37%', top: '88%', size: 2, delay: '2.1s', duration: '9.8s', color: 'rgba(251, 191, 36, 0.35)' },
  { id: 12, left: '79%', top: '52%', size: 2, delay: '4.4s', duration: '10.6s', color: 'rgba(129, 140, 248, 0.42)' },
];

export const InteractiveAura: React.FC = () => {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer) return;

    const el = glowRef.current;
    if (!el) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;
    let active = false;

    const render = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      el.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;

      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        rafId = requestAnimationFrame(render);
      } else {
        active = false;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      el.style.opacity = '1';
      if (!active) {
        active = true;
        rafId = requestAnimationFrame(render);
      }
    };

    const onPointerLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle GPU-accelerated cursor ambient electric-blue glow (desktop fine pointer only) */}
      <div
        ref={glowRef}
        className="hidden lg:block fixed top-0 left-0 w-[480px] h-[480px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.11) 0%, rgba(59, 130, 246, 0.05) 36%, rgba(2, 4, 10, 0) 72%)',
        }}
      />

      {/* Lightweight ambient drifting particles */}
      {AMBIENT_PARTICLES.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full animate-mote-drift"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
};
