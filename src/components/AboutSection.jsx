import { motion } from 'framer-motion';
import { ExternalLink, Cpu, Database, Layers, GraduationCap } from 'lucide-react';

export default function AboutSection() {
  const highlights = [
    {
      icon: GraduationCap,
      title: 'B.Tech AI & Data Science',
      desc: 'Aalim Muhammed Salegh College of Engineering · CGPA 8.28',
    },
    {
      icon: Layers,
      title: 'Co-Founder @ VMAKITEC',
      desc: 'MSME-registered tech startup delivering web, mobile & AI',
      link: 'https://www.vmakitec.tech/',
    },
    {
      icon: Cpu,
      title: 'Agentic AI & ML Systems',
      desc: 'Oracle Certified Agentic AI + MindTwin 4-tier ML architecture',
    },
    {
      icon: Database,
      title: 'Python, SQL & Power BI',
      desc: 'End-to-end ETL pipelines, PostgreSQL & executive BI dashboards',
    },
  ];

  return (
    <section id="about" className="border-b border-zinc-200 bg-[#FAFAFA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Chapter Header */}
        <div className="mb-10">
          <p className="font-mono text-xs font-bold tracking-widest text-red-600">
            CH. 01 —— THE ENGINEER
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
            Engineering Philosophy &amp; Core Foundations
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            Bridging data science, machine learning, and production full-stack software.
          </p>
        </div>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm sm:p-10"
        >
          <span className="inline-block rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-red-700">
            ABOUT IRFAN KHAN J
          </span>

          <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-3xl">
            Turning Raw Data &amp; AI Models into Reliable Products
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-6 text-sm leading-relaxed text-zinc-600 md:grid-cols-2">
            <p>
              I am a final-year B.Tech Artificial Intelligence &amp; Data Science student (2023–2027,
              CGPA 8.28) at Aalim Muhammed Salegh College of Engineering, Chennai. My core
              focus lies in building clean Python &amp; SQL data pipelines, exploratory feature
              engineering, and Power BI analytics that drive clear decisions.
            </p>
            <p>
              Alongside my studies, I co-founded{' '}
              <span className="font-semibold text-zinc-900">
                Vmakitec Services and Tech Solutions (MSME Registered)
              </span>
              —turning real client requirements like{' '}
              <span className="font-semibold text-zinc-900">YAS Kitchen</span> into fast,
              production-ready websites, mobile apps, and AI-powered business workflows.
            </p>
          </div>

          {/* 4-Column Highlight Strip */}
          <div className="mt-8 grid grid-cols-1 gap-4 border-t border-zinc-200 pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-4 transition-colors hover:border-red-200"
                >
                  <Icon className="h-5 w-5 text-red-600" />
                  <h4 className="mt-3 text-sm font-bold text-zinc-900">{item.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600">{item.desc}</p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700"
                    >
                      <span>vmakitec.tech</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
