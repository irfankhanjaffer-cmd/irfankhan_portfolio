import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { PROFILE, VMAKITEC } from '../data/portfolio';

const NAV_ITEMS = [
  { label: 'About', href: '#about', id: 'about', external: false },
  { label: 'Work', href: '#work', id: 'work', external: false },
  { label: 'Experience', href: '#resume', id: 'resume', external: false },
  { label: 'VMAKITEC', href: VMAKITEC.website, id: 'vmakitec-ext', external: true },
  { label: 'Contact', href: '#contact', id: 'contact', external: false },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 110);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background portfolio scroll (both native & Lenis) when nav drawer is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      window.__lenis?.stop();
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.__lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.__lenis?.start();
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(Boolean);
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-40">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-7 text-[#121620] sm:px-10 md:px-12">
          {/* Iconic © Code by Irfan + subtle Resume download link */}
          <div className="flex flex-col items-start gap-1.5">
            <a
              href="#home"
              className="group flex items-center gap-1.5 text-[15px] font-medium tracking-tight text-[#121620] transition-opacity hover:opacity-75"
            >
              <span className="transition-transform duration-500 group-hover:rotate-[360deg]">
                ©
              </span>
              <span>Code by Irfan</span>
            </a>
            <a
              href={PROFILE.resumeUrl}
              download="Irfan_Khan_J_Resume.pdf"
              data-cursor="↓ PDF"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-cobalt px-4 py-2 text-xs font-semibold text-white shadow-md shadow-cobalt/25 ring-2 ring-cobalt/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cobalt-hover hover:shadow-lg hover:shadow-cobalt/35"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              <Download className="h-3.5 w-3.5 animate-bounce [animation-duration:2.2s]" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Minimal horizontal links */}
          <nav className="hidden items-center gap-9 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = !item.external && activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  data-cursor={item.external ? '↗ Visit' : `↓ ${item.label}`}
                  className="group relative inline-flex items-center gap-1 py-1 text-[15px] font-medium text-[#121620]/85 transition-colors hover:text-[#121620]"
                >
                  <span>{item.label}</span>
                  {item.external && <ArrowUpRight className="h-3.5 w-3.5 text-cobalt" />}
                  <span
                    className={`absolute left-1/2 -bottom-2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-cobalt transition-transform duration-300 ${
                      active ? 'scale-100' : 'scale-0 group-hover:scale-75'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="h-12 w-12 md:hidden" />
        </div>
      </header>

      {/* Floating circular hamburger button (z-[80], always clickable) */}
      <button
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen((o) => !o)}
        className={`fixed top-4 right-4 z-[80] flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-all duration-300 sm:top-6 sm:right-6 sm:h-16 sm:w-16 ${
          menuOpen
            ? 'bg-cobalt text-white scale-100'
            : scrolled
              ? 'bg-ink text-white hover:bg-cobalt scale-100'
              : 'bg-ink text-white hover:bg-cobalt md:scale-0 md:pointer-events-none'
        }`}
      >
        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Curved slide-out navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[65] bg-black/45 backdrop-blur-[2px]"
            />
            <motion.aside
              key="nav-drawer"
              data-lenis-prevent
              initial={{ x: '105%' }}
              animate={{ x: '0%', transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
              exit={{ x: '105%', transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] } }}
              className="fixed top-0 right-0 bottom-0 z-[70] flex w-full max-w-[460px] flex-col justify-between overflow-y-auto overscroll-contain bg-ink px-10 py-14 text-white shadow-2xl sm:px-14"
            >
              <div className="pointer-events-none absolute top-[-12%] -left-12 bottom-[-12%] w-24 rounded-l-[100%] bg-ink" />

              <div className="relative z-10 mt-12">
                <p className="mb-8 border-b border-white/20 pb-4 text-[11px] uppercase tracking-[0.18em] text-white/45">
                  Navigation
                </p>
                <ul className="space-y-4">
                  {[{ label: 'Home', href: '#home', id: 'home' }, ...NAV_ITEMS].map((item) => {
                    const active = activeId === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noreferrer' : undefined}
                          onClick={() => setMenuOpen(false)}
                          className="group flex items-center gap-4 text-4xl font-normal tracking-tight text-white transition-transform duration-300 hover:translate-x-2 sm:text-5xl"
                        >
                          <span
                            className={`h-2.5 w-2.5 rounded-full bg-white transition-opacity ${
                              active ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                            }`}
                          />
                          <span>{item.label}</span>
                          {item.external && <ArrowUpRight className="h-6 w-6 text-cobalt-soft" />}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="relative z-10 border-t border-white/15 pt-6 space-y-5">
                <a
                  href={PROFILE.resumeUrl}
                  download="Irfan_Khan_J_Resume.pdf"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-cobalt-hover"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download Resume (PDF)</span>
                </a>
                <div>
                  <p className="mb-4 text-[11px] uppercase tracking-[0.18em] text-white/45">
                    Socials
                  </p>
                <div className="flex flex-wrap gap-6 text-sm text-white/90">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-cobalt-soft transition-colors"
                  >
                    LinkedIn
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-cobalt-soft transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.vmakitec.tech/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-cobalt-soft transition-colors"
                  >
                    VMAKITEC
                  </a>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:text-cobalt-soft transition-colors"
                    >
                      Email
                    </a>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
