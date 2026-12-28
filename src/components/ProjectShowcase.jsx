import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const BG_BY_TYPE = {
  ecommerce: 'bg-[#0B1220]',
  mindtwin: 'bg-[#06281A]',
  civicgov: 'bg-[#17102E]',
  'yas-kitchen': 'bg-[#2A0A12]',
};

const WORK_ITEMS = PROJECTS.map((p) => ({
  ...p,
  cardBg: BG_BY_TYPE[p.visualType] || 'bg-[#1C1D20]',
}));

const FILTERS = ['All', 'Data & BI', 'AI & ML', 'Full-Stack'];

function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    window.__lenis?.stop();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      window.__lenis?.start();
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            key="m-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[85] bg-black/65 backdrop-blur-sm"
          />
          <motion.div
            key="m-card"
            data-lenis-prevent
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.32 } }}
            exit={{ opacity: 0, y: 20, scale: 0.98, transition: { duration: 0.2 } }}
            className="fixed inset-4 z-[86] mx-auto my-auto flex max-h-[90vh] max-w-4xl flex-col overflow-hidden rounded-3xl bg-white text-ink shadow-2xl sm:inset-8"
          >
            <div className={`relative h-56 shrink-0 sm:h-72 ${project.cardBg}`}>
              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/55">
                    {project.category}
                  </p>
                  <p className="mt-2 text-2xl font-normal sm:text-3xl">{project.title}</p>
                  <p className="mt-2 text-xs text-white/65">{project.subtitleShort}</p>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <button
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-ink shadow hover:bg-cobalt hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/75">
                  {project.number} · {project.category}
                </p>
                <h3 className="mt-1 text-3xl font-normal sm:text-4xl">{project.title}</h3>
              </div>
            </div>

            <div
              data-lenis-prevent
              className="overflow-y-auto overscroll-contain p-6 sm:p-8"
            >
              <div className="grid gap-8 md:grid-cols-3">
                <div className="md:col-span-2">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">Overview</p>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink/85">
                    {project.description}
                  </p>
                  <p className="mt-7 text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    Key Highlights
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-ink/85">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-6 rounded-2xl bg-surface p-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-ink-muted">Stack</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs text-ink/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cobalt px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-cobalt-hover"
                    >
                      <span>{project.liveLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <div className="rounded-xl border border-black/10 bg-white px-4 py-3 text-center text-xs text-ink-muted">
                      {project.liveLabel}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function ProjectShowcase() {
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const visibleItems = useMemo(() => {
    if (filter === 'All') return WORK_ITEMS;
    return WORK_ITEMS.filter((item) => item.filterTag === filter);
  }, [filter]);

  const countFor = (cat) =>
    cat === 'All' ? WORK_ITEMS.length : WORK_ITEMS.filter((i) => i.filterTag === cat).length;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.work-card', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="work" className="bg-paper pb-24 text-ink sm:pb-32">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 md:px-14">
        {/* Section header + Aadarsh-style filter pills */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-ink-muted">Recent Work</p>
            <h2 className="mt-2 text-3xl font-normal tracking-[-0.02em] sm:text-5xl">
              Selected projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {FILTERS.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-black/15 bg-transparent text-ink hover:border-cobalt hover:text-cobalt'
                  }`}
                >
                  {f}
                  <sup className={`ml-1 text-[10px] ${active ? 'text-white/70' : 'text-ink-muted'}`}>
                    {countFor(f)}
                  </sup>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Editorial Grid */}
        <div className="work-grid grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
          {visibleItems.map((project) => (
            <article
              key={project.number}
              data-cursor="View"
              onClick={() => setSelected(project)}
              className="work-card group cursor-pointer"
            >
              <div
                className={`relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/10 ${project.cardBg} shadow-sm transition-shadow duration-300 group-hover:shadow-xl`}
              >
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-[#0F172A] p-7 text-white">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-white/60">
                      <span>{project.number}</span>
                      <span>Real-Time App</span>
                    </div>
                    <div>
                      <p className="text-2xl font-normal tracking-tight sm:text-3xl">
                        CivicGov Portal
                      </p>
                      <p className="mt-2 text-xs text-white/65">
                        3 Roles · 4 Statuses · Token Auth · Before/After Proof
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] text-white/80"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-col gap-1 border-b border-black/10 pb-5 sm:mt-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="text-xl font-normal leading-snug tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl lg:text-3xl">
                  {project.title}
                </h3>
                <span className="shrink-0 text-xs text-ink-muted sm:text-sm">
                  {project.subtitleShort}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Centered Archive Pill */}
        <div className="mt-16 flex justify-center">
          <MagneticButton
            href="https://github.com/irfankhanjaffer-cmd"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-black/20 bg-transparent px-11 py-5 text-[15px] font-normal text-ink transition-colors hover:border-cobalt hover:text-white"
            fillClassName="bg-cobalt"
            strength={0.22}
          >
            More work
            <sup className="ml-1 text-[10px] opacity-70">GH</sup>
          </MagneticButton>
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
