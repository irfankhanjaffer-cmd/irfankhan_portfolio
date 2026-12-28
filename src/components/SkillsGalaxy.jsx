import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILLS } from '../data/portfolio';

const ORBIT_NODES = [
  { name: 'Python', cat: 'Languages', ring: 1, angle: 15 },
  { name: 'SQL', cat: 'Languages', ring: 1, angle: 135 },
  { name: 'PostgreSQL', cat: 'Languages', ring: 1, angle: 255 },
  { name: 'Pandas', cat: 'AI / ML', ring: 2, angle: 35 },
  { name: 'NumPy', cat: 'AI / ML', ring: 2, angle: 110 },
  { name: 'Feature Eng.', cat: 'AI / ML', ring: 2, angle: 185 },
  { name: 'Agentic AI', cat: 'AI / ML', ring: 2, angle: 260 },
  { name: 'FastAPI ML', cat: 'AI / ML', ring: 2, angle: 325 },
  { name: 'Power BI', cat: 'Data & Tools', ring: 3, angle: 0 },
  { name: 'React / Next', cat: 'Web & Mobile', ring: 3, angle: 60 },
  { name: 'Flutter', cat: 'Web & Mobile', ring: 3, angle: 120 },
  { name: 'Firebase', cat: 'Data & Tools', ring: 3, angle: 180 },
  { name: 'GitHub', cat: 'Data & Tools', ring: 3, angle: 240 },
  { name: 'Matplotlib', cat: 'Data & Tools', ring: 3, angle: 300 },
];

const FILTERS = ['All', 'AI / ML', 'Languages', 'Web & Mobile', 'Data & Tools'];

export default function SkillsGalaxy() {
  const [filter, setFilter] = useState('All');
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [startX, setStartX] = useState(0);

  const handlePointerDown = (e) => {
    setDragging(true);
    setStartX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    const delta = e.clientX - startX;
    setRotation((prev) => prev + delta * 0.35);
    setStartX(e.clientX);
  };

  const handlePointerUp = () => setDragging(false);

  return (
    <section id="skills" className="border-b border-zinc-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Pills */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-bold tracking-widest text-red-600">
              CH. 02 —— THE TOOLKIT
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              Orbital Core &amp; Technical Skills
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Drag the orbital matrix or filter by discipline.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                  filter === f
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'border border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-red-300 hover:text-red-600'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Light Red-White Interactive Orbital Matrix */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="relative mb-10 flex h-[380px] w-full cursor-grab select-none items-center justify-center overflow-hidden rounded-3xl border border-zinc-200 bg-gradient-to-br from-white via-red-50/40 to-zinc-50 shadow-inner active:cursor-grabbing sm:h-[430px]"
        >
          {/* Top-Left Badge */}
          <div className="pointer-events-none absolute top-4 left-4 z-20 rounded-xl border border-zinc-200 bg-white/90 px-3.5 py-2 shadow-sm backdrop-blur-sm">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-red-600">
              INTERACTIVE SKILL ORBIT
            </p>
            <p className="text-[11px] text-zinc-500">Drag horizontally to rotate</p>
          </div>

          {/* Concentric Orbital Rings */}
          <div className="relative flex items-center justify-center">
            <div className="h-[150px] w-[150px] rounded-full border border-red-200/80 sm:h-[170px] sm:w-[170px]" />
            <div className="absolute h-[250px] w-[250px] rounded-full border border-dashed border-red-300/60 sm:h-[290px] sm:w-[290px]" />
            <div className="absolute h-[340px] w-[340px] rounded-full border border-zinc-200 sm:h-[400px] sm:w-[400px]" />

            {/* Central Core */}
            <div className="absolute flex h-20 w-20 flex-col items-center justify-center rounded-full bg-red-600 text-center text-white shadow-lg shadow-red-600/30">
              <span className="text-[10px] font-bold uppercase tracking-widest text-red-100">
                CORE
              </span>
              <span className="text-xs font-extrabold">AI &amp; DATA</span>
            </div>

            {/* Skill Nodes */}
            {ORBIT_NODES.map((node) => {
              const isMatch = filter === 'All' || node.cat === filter;
              const radius = node.ring === 1 ? 82 : node.ring === 2 ? 140 : 192;
              const rad = ((node.angle + rotation) * Math.PI) / 180;
              const x = Math.cos(rad) * radius;
              const y = Math.sin(rad) * radius * 0.72; // slight perspective ellipse

              return (
                <motion.div
                  key={node.name}
                  animate={{
                    x,
                    y,
                    opacity: isMatch ? 1 : 0.22,
                    scale: isMatch ? 1 : 0.88,
                  }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  className={`absolute rounded-full border px-3 py-1 text-xs font-bold shadow-sm ${
                    isMatch
                      ? 'border-red-200 bg-white text-zinc-900'
                      : 'border-zinc-200 bg-zinc-100 text-zinc-400'
                  }`}
                >
                  <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-red-600" />
                  {node.name}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 4 White Category Summary Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS.map((group) => (
            <div
              key={group.group}
              className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-5 shadow-sm"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-red-600">
                {group.group}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-800"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
