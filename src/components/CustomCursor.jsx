import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const pulseRef = useRef(null);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reduced) return;

    const dot = dotRef.current;
    const pulse = pulseRef.current;
    if (!dot || !pulse) return;

    const xTo = gsap.quickTo(dot, 'x', { duration: 0.28, ease: 'power3.out' });
    const yTo = gsap.quickTo(dot, 'y', { duration: 0.28, ease: 'power3.out' });

    let labelTimer = null;

    const onMove = (e) => {
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target.closest('[data-cursor]');
      if (target) {
        setLabel(target.getAttribute('data-cursor') || '');
      } else if (!labelTimer) {
        setLabel('');
      }
    };

    const onClick = (e) => {
      const link = e.target.closest('a[href^="#"], button, a[target="_blank"]');

      // Crisp cobalt ripple ring bursting at cursor position
      gsap.killTweensOf(pulse);
      gsap.set(pulse, { x: e.clientX, y: e.clientY, scale: 0.25, opacity: 0.9 });
      gsap.to(pulse, {
        scale: link ? 2.4 : 1.5,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
      });

      // Quick tactile bounce on main cursor
      gsap.fromTo(
        dot,
        { scale: 0.78 },
        { scale: 1, duration: 0.42, ease: 'back.out(2.2)' }
      );

      // Show animated label briefly when clicking Work / About / Contact / VMAKITEC
      const navLink = e.target.closest('header a, aside a');
      if (navLink) {
        const text = navLink.textContent?.replace(/[©↗]/g, '').trim();
        if (text) {
          setLabel(navLink.getAttribute('href')?.startsWith('http') ? '↗ Visit' : `↓ ${text}`);
          clearTimeout(labelTimer);
          labelTimer = setTimeout(() => {
            setLabel('');
            labelTimer = null;
          }, 750);
        }
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onClick, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      clearTimeout(labelTimer);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onClick);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  const isExpanded = Boolean(label);

  return (
    <>
      {/* Expanding click ripple ring */}
      <div
        ref={pulseRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[94] hidden h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cobalt opacity-0 md:block"
      />

      {/* Main smooth cursor */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[95] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-[width,height,background-color,opacity] duration-300 ease-out md:flex ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          isExpanded
            ? 'h-20 w-20 bg-cobalt text-white shadow-xl'
            : 'h-3 w-3 bg-ink/80 mix-blend-difference'
        }`}
      >
        <span
          className={`whitespace-nowrap text-[11px] font-medium tracking-wide transition-opacity duration-200 ${
            isExpanded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {label}
        </span>
      </div>
    </>
  );
}
