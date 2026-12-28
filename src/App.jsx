import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import OpeningReveal from './components/OpeningReveal';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyUsArch from './components/WhyUsArch';
import ProjectShowcase from './components/ProjectShowcase';
import VmakitecSection from './components/VmakitecSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import PortfolioBot from './components/PortfolioBot';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    window.__lenis = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Smooth cinematic scroll for every internal anchor link (#work, #about, #vmakitec, #contact, etc.)
    const onAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      lenis.scrollTo(target, {
        offset: hash === '#home' ? 0 : -12,
        duration: 1.25,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink overflow-x-clip">
        <OpeningReveal />
        <CustomCursor />
        <Navbar />
        <main className="w-full">
          <Hero />
          <WhyUsArch />
          <ProjectShowcase />
          <VmakitecSection onSelectService={setSelectedService} />
          <ResumeSection />
        </main>
        <ContactSection selectedService={selectedService} />
        <PortfolioBot />
      </div>
    </MotionConfig>
  );
}
