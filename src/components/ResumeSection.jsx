import { Award, Briefcase, Code2, Download, ExternalLink, Globe, GraduationCap, Languages } from 'lucide-react';
import { EXPERIENCE, SKILLS, CERTIFICATIONS, EDUCATION, PROFILE } from '../data/portfolio';

export default function ResumeSection() {
  return (
    <section id="resume" className="bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 md:px-14">
        {/* Section Header + Resume Download + Cobalt Globe */}
        <div className="relative mb-20 border-b border-black/15 pb-12">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-cobalt">
                Resume &amp; Background
              </p>
              <h2 className="mt-3 text-4xl font-normal tracking-[-0.025em] text-ink sm:text-6xl">
                Experience &amp; Credentials
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={PROFILE.resumeUrl}
                download="Irfan_Khan_J_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white shadow-lg transition-colors hover:bg-cobalt"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </a>
              <div className="hidden h-14 w-14 items-center justify-center rounded-full bg-cobalt text-white shadow-lg sm:flex">
                <Globe className="h-7 w-7 stroke-[1.35] spin-globe" />
              </div>
            </div>
          </div>
        </div>

        {/* 1. EXPERIENCE — Clean vertical timeline */}
        <div>
          <div className="mb-8 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
              <Briefcase className="h-4 w-4" />
            </span>
            <h3 className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              Experience
            </h3>
          </div>

          <div className="relative space-y-8 border-l-2 border-cobalt/25 pl-7 sm:pl-10">
            {EXPERIENCE.map((exp, idx) => (
              <div
                key={exp.role}
                className="relative rounded-3xl border border-black/10 bg-surface p-6 sm:p-9"
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-9 -left-[37px] h-4 w-4 rounded-full border-4 border-white sm:-left-[49px] ${
                    idx === 0 ? 'bg-cobalt' : 'bg-ink/40'
                  }`}
                />

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="text-2xl font-medium tracking-tight text-ink sm:text-[1.75rem]">
                      {exp.role}
                    </h4>
                    <p className="mt-1.5 text-base font-medium text-cobalt">
                      {exp.org}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-black/10 bg-white px-4 py-1.5 text-xs font-medium text-ink">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-ink/80">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {exp.link && (
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                  >
                    <span>Visit vmakitec.tech</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 2. EDUCATION — Clear 2-column highlight cards */}
        <div className="mt-20">
          <div className="mb-8 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
              <GraduationCap className="h-4 w-4" />
            </span>
            <h3 className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              Education
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <div
                key={edu.degree}
                className={`flex flex-col justify-between rounded-3xl border p-7 sm:p-9 ${
                  idx === 0
                    ? 'border-cobalt/35 bg-cobalt/[0.04]'
                    : 'border-black/10 bg-surface'
                }`}
              >
                <div>
                  <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-medium text-cobalt border border-black/5">
                    {edu.period}
                  </span>
                  <h4 className="mt-4 text-xl font-medium leading-snug text-ink sm:text-2xl">
                    {edu.degree}
                  </h4>
                  <p className="mt-2 text-[15px] text-ink/70">{edu.school}</p>
                </div>

                <div className="mt-6">
                  <span
                    className={`inline-block rounded-full px-4 py-1.5 text-xs font-semibold ${
                      idx === 0
                        ? 'bg-cobalt text-white'
                        : 'bg-white text-ink border border-black/10'
                    }`}
                  >
                    {edu.score}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. CERTIFICATIONS — 3-column standout feature cards */}
        <div className="mt-20">
          <div className="mb-8 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
              <Award className="h-4 w-4" />
            </span>
            <h3 className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CERTIFICATIONS.map((cert) => {
              const isGold = cert.title.includes('Gold');
              return (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between rounded-3xl border border-black/10 bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/40 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-cobalt shadow-sm">
                        <Award className="h-5 w-5" />
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          isGold
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : 'bg-cobalt/10 text-cobalt'
                        }`}
                      >
                        {isGold ? 'Elite + Gold · 92%' : cert.title.includes('Elite') ? 'Elite' : 'Certified'}
                      </span>
                    </div>

                    <h4 className="mt-5 text-lg font-medium leading-snug text-ink sm:text-xl">
                      {cert.title}
                    </h4>
                  </div>

                  <p className="mt-5 border-t border-black/10 pt-4 text-xs font-medium text-ink-muted">
                    {cert.issuer} · {cert.date}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. TECHNICAL SKILLS — Crisp readable category cards */}
        <div className="mt-20">
          <div className="mb-8 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
              <Code2 className="h-4 w-4" />
            </span>
            <h3 className="text-2xl font-medium tracking-tight text-ink sm:text-3xl">
              Technical Skills
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((group, idx) => {
              const isLastOrphan = idx === SKILLS.length - 1 && SKILLS.length % 3 === 1;
              return (
                <div
                  key={group.group}
                  className={`rounded-2xl border border-black/10 bg-surface p-6 ${
                    isLastOrphan
                      ? 'lg:col-span-3 lg:flex lg:items-center lg:justify-between lg:gap-6'
                      : ''
                  }`}
                >
                  <h4 className="text-base font-semibold tracking-tight text-ink">
                    {group.group}
                  </h4>
                  <div className={`flex flex-wrap gap-2 ${isLastOrphan ? 'mt-4 lg:mt-0' : 'mt-4'}`}>
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[13px] text-ink/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 5. LANGUAGES */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/10 bg-surface px-7 py-5">
          <div className="flex items-center gap-2.5">
            <Languages className="h-5 w-5 text-cobalt" />
            <span className="text-base font-semibold text-ink">Languages</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['English', 'Tamil', 'Hindi'].map((lang) => (
              <span
                key={lang}
                className="rounded-full border border-black/10 bg-white px-4 py-1.5 text-sm font-medium text-ink"
              >
                {lang}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
