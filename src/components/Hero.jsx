import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Globe, User } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import ThreeHeroCanvas from './ThreeHeroCanvas';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const portraitRef = useRef(null);
  const marqueeRef = useRef(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(portraitRef.current, {
        y: 65,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(marqueeRef.current, {
        xPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden bg-white text-[#121620]"
      style={{
        background:
          'radial-gradient(ellipse 68% 72% at 50% 42%, #FFFFFF 48%, #F0F2F6 100%)',
      }}
    >
      {/* Subtle interactive Three.js r188 WebGL backdrop */}
      <ThreeHeroCanvas />

      {/* Seamless studio cutout portrait (multiply on wrapper lets 3D lines show behind shoulders) */}
      <div
        ref={portraitRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-20 z-[2] flex items-end justify-center sm:top-10"
        style={{ mixBlendMode: 'multiply' }}
      >
        {!imgError ? (
          <img
            src={PROFILE.photoUrl}
            alt={PROFILE.fullName}
            onError={() => setImgError(true)}
            className="h-[64%] w-auto max-w-[92%] object-contain object-bottom sm:h-[82%] md:h-[96%]"
          />
        ) : (
          <div className="mb-40 flex h-44 w-44 items-center justify-center rounded-full bg-ink/10">
            <User className="h-20 w-20 text-ink/50" />
          </div>
        )}
      </div>

      {/* Mobile compact location pill */}
      <div className="absolute left-5 top-[17.5%] z-10 inline-flex items-center gap-2 rounded-full bg-[#121620] px-3.5 py-1.5 text-[11px] text-white shadow-md md:hidden">
        <Globe className="h-3.5 w-3.5 text-cobalt-soft spin-globe" />
        <span>Chennai, IN</span>
      </div>

      {/* Left floating navy-charcoal pill hanger: Located in Chennai, India */}
      <div className="absolute left-0 top-[36%] z-10 hidden items-center gap-5 rounded-r-full bg-[#121620] py-3 pl-8 pr-3.5 text-white shadow-xl md:flex">
        <div className="text-[14px] leading-tight">
          <p className="text-white/70">Located</p>
          <p className="text-white/70">in</p>
          <p className="font-medium text-white">Chennai, IN</p>
        </div>
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cobalt text-white">
          <Globe className="h-7 w-7 stroke-[1.5] spin-globe" />
        </div>
      </div>

      {/* Right role block */}
      <div className="absolute left-5 right-5 top-[24.5%] z-10 max-w-[290px] text-[#121620] sm:left-auto sm:right-12 sm:top-[28%] md:right-[7%] md:top-[35%]">
        <ArrowDownRight className="mb-3 h-5 w-5 stroke-[1.75] text-cobalt sm:mb-8 sm:h-6 sm:w-6 md:mb-14 md:h-7 md:w-7" />
        <p className="text-2xl font-medium leading-snug tracking-tight sm:text-3xl md:text-[2.1rem]">
          {PROFILE.headline}
        </p>
        <p className="mt-1 text-sm font-normal text-[#121620]/65 sm:text-lg">
          {PROFILE.subHeadline}
        </p>
      </div>

      {/* Giant bottom infinite horizontal marquee (crisp electric cobalt over white & navy) */}
      <div
        ref={marqueeRef}
        className="relative z-10 mb-14 w-full overflow-hidden sm:mb-7 md:mb-8"
      >
        <h1 className="sr-only">
          {PROFILE.fullName} — {PROFILE.headline}
        </h1>
        <div className="hero-marquee select-none">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="whitespace-nowrap pr-10 text-[16vw] font-medium leading-[0.95] tracking-[-0.035em] text-cobalt sm:text-[13.5vw] md:text-[11.5vw]"
            >
              {PROFILE.fullName} —
            </span>
          ))}
        </div>
      </div>

      {/* Subtle bottom hairline framing the light hero into the white intro */}
      <div className="pointer-events-none relative z-10 h-px w-full bg-black/[0.06]" />
    </section>
  );
}
