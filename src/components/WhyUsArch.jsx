import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE, WHY_US } from '../data/portfolio';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function WhyUsArch() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.intro-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-paper text-ink pt-24 pb-20 sm:pt-36 sm:pb-28"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 md:px-14">
        {/* Exact Dennis / Aadarsh 2-column editorial intro */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <h2 className="intro-reveal text-[1.75rem] font-normal leading-[1.22] tracking-[-0.02em] text-ink sm:text-4xl lg:col-span-8 lg:text-[2.65rem]">
            Building practical AI and full-stack products that solve real-world problems. Together
            we turn raw data into clean, reliable systems.
          </h2>

          <div className="intro-reveal lg:col-span-4">
            <p className="text-[15px] leading-[1.7] text-ink/75">{WHY_US.description}</p>

            <div className="mt-8 lg:mt-14">
              <MagneticButton
                href="#resume"
                className="h-32 w-32 rounded-full bg-ink text-sm font-normal text-white shadow-xl sm:h-44 sm:w-44 sm:text-[15px]"
                fillClassName="bg-cobalt"
                strength={0.32}
              >
                About me
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Clean editorial stats row */}
        <div className="intro-reveal mt-20 grid grid-cols-2 gap-8 border-t border-black/10 pt-10 md:grid-cols-4">
          {WHY_US.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-4xl font-normal tracking-tight tabular-nums text-ink sm:text-5xl">
                {metric.decimals > 0 ? metric.value.toFixed(metric.decimals) : metric.value}
                {metric.suffix}
              </p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        <p className="intro-reveal mt-10 text-xs text-ink-muted">
          {PROFILE.location} · {PROFILE.availability}
        </p>
      </div>
    </section>
  );
}
