import {
  ArrowRight,
  BarChart3,
  Check,
  Code2,
  ExternalLink,
  Palette,
  Rocket,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { VMAKITEC } from '../data/portfolio';

const CAPABILITIES = [
  {
    num: '01',
    title: 'AI & Machine Learning',
    desc: 'Agentic AI workflows, crisis-risk NLP classifiers, FastAPI ML services, and Generative AI systems built to run reliably.',
  },
  {
    num: '02',
    title: 'Data Engineering & BI',
    desc: 'Automated Python (Pandas, NumPy) ETL pipelines, optimized PostgreSQL queries, and crisp Power BI KPI dashboards.',
  },
  {
    num: '03',
    title: 'The full package',
    desc: 'End-to-end websites, mobile apps, and digital transformation delivered reliably through VMAKITEC.',
  },
];

const SERVICE_ICONS = {
  'Web Development': Code2,
  'Mobile App Development': Smartphone,
  'AI Solutions': Sparkles,
  'Data Analytics': BarChart3,
  'UI/UX Design': Palette,
  'Digital Transformation': Rocket,
};

const SERVICE_TAGS = {
  'Web Development': 'Full-Stack & SEO',
  'Mobile App Development': 'iOS & Android',
  'AI Solutions': 'LLMs & Automation',
  'Data Analytics': 'ETL & Power BI',
  'UI/UX Design': 'Design Systems',
  'Digital Transformation': 'Cloud & Workflows',
};

export default function VmakitecSection({ onSelectService }) {
  return (
    <section id="vmakitec" className="bg-surface text-ink">
      {/* Light capabilities band */}
      <div className="mx-auto max-w-[1320px] px-6 py-24 sm:px-10 md:px-14 sm:py-28">
        <h2 className="text-3xl font-normal tracking-[-0.02em] text-ink sm:text-5xl">
          I can help you with <span className="text-ink-muted">. . .</span>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
          {CAPABILITIES.map((cap) => (
            <div key={cap.num} className="border-t border-black/15 pt-7">
              <p className="text-xs text-ink-muted">{cap.num}</p>
              <h3 className="mt-6 text-2xl font-normal tracking-tight text-ink">{cap.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-ink/70">{cap.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* High-contrast dark VMAKITEC Services showcase */}
      <div className="relative overflow-hidden bg-ink py-24 text-white sm:py-28">
        {/* Subtle ambient cobalt depth glow */}
        <div className="pointer-events-none absolute -top-24 right-1/4 h-[380px] w-[380px] rounded-full bg-cobalt/20 blur-[130px]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-[320px] w-[320px] rounded-full bg-cobalt/15 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-[1320px] px-6 sm:px-10 md:px-14">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cobalt/40 bg-cobalt/15 px-3.5 py-1 text-[11px] uppercase tracking-[0.18em] text-cobalt-soft">
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt-soft" />
                {VMAKITEC.badge}
              </span>
              <h3 className="mt-4 text-3xl font-normal tracking-[-0.02em] text-white sm:text-5xl">
                {VMAKITEC.tagline}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
                {VMAKITEC.summary}
              </p>
            </div>

            <a
              href={VMAKITEC.website}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cobalt px-6 py-3 text-sm font-medium text-white shadow-lg shadow-cobalt/25 transition-all hover:bg-cobalt-hover hover:-translate-y-0.5"
            >
              <span>Visit vmakitec.tech</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VMAKITEC.services.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.title] || Code2;
              const isFeatured = service.title === 'AI Solutions';

              return (
                <div
                  key={service.title}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    isFeatured
                      ? 'border-cobalt/70 bg-gradient-to-br from-cobalt/25 via-[#1C2136] to-[#151822] shadow-2xl shadow-cobalt/15'
                      : 'border-white/10 bg-white/[0.04] hover:border-cobalt/60 hover:bg-white/[0.07]'
                  }`}
                >
                  {/* Top glowing hover accent bar */}
                  <div
                    className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cobalt via-sky-400 to-cobalt transition-opacity duration-300 ${
                      isFeatured ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />

                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-colors duration-300 ${
                          isFeatured
                            ? 'bg-cobalt text-white'
                            : 'bg-cobalt/15 text-cobalt-soft group-hover:bg-cobalt group-hover:text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col items-end gap-1.5">
                        <span className="text-[11px] font-medium tracking-wider text-white/40">
                          0{idx + 1}
                        </span>
                        {isFeatured && (
                          <span className="rounded-full bg-cobalt px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                            Flagship
                          </span>
                        )}
                      </div>
                    </div>

                    <h4 className="mt-6 text-2xl font-normal tracking-tight text-white">
                      {service.title}
                    </h4>

                    <p className="mt-2 inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-cobalt-soft">
                      {SERVICE_TAGS[service.title] || 'Custom Solution'}
                    </p>

                    <ul className="mt-6 space-y-2.5 text-xs leading-relaxed text-white/70">
                      {service.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cobalt-soft" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contact"
                    onClick={() => onSelectService(service.title)}
                    className={`mt-8 inline-flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-xs font-medium transition-all duration-300 ${
                      isFeatured
                        ? 'border-cobalt bg-cobalt text-white hover:bg-cobalt-hover'
                        : 'border-white/15 bg-white/[0.04] text-white/85 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white'
                    }`}
                  >
                    <span>Request {service.title}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
