import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Cpu, Database, Monitor, Server, Terminal } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

const iconMap: Record<string, typeof Monitor> = {
  Frontend: Monitor,
  Backend: Server,
  DevOps: Terminal,
  Databases: Database,
  'System Administration': Server,
  'Microsoft 365': Monitor,
  Networking: Terminal,
  Security: Cpu,
};

const categoryDescriptions: Record<string, string> = {
  Frontend: 'Responsive interfaces, reusable components, and polished user experiences.',
  Backend: 'Secure APIs, authentication, business logic, and reliable service boundaries.',
  Databases: 'Data schemas, query planning, indexing, and high-integrity storage.',
  DevOps: 'Linux operations, containers, automated workflows, and cloud environments.',
};

const auxiliaryTools = [
  'Vite',
  'Axios',
  'Mongoose',
  'bcrypt',
  'CORS',
  'Nodemon',
  'Figma',
  'Postman',
  'VS Code',
  'Chrome DevTools',
];

const SkillsSection = () => {
  const { skills, track } = usePortfolio();
  const [activeCategoryName, setActiveCategoryName] = useState('Frontend');
  const [viewMode, setViewMode] = useState<'core' | 'aux'>('core');
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (skills[0]) setActiveCategoryName(skills[0].category);
  }, [skills, track]);

  const activeCategory =
    skills.find((category) => category.category === activeCategoryName) || skills[0];
  if (!activeCategory) return null;

  const ActiveIcon = iconMap[activeCategory.category] || Cpu;
  const visibleSkills = viewMode === 'core' ? activeCategory.skills : auxiliaryTools;

  return (
    <section id="skills" className="relative overflow-hidden bg-transparent py-24 md:py-32">
      <div
        aria-hidden="true"
        className="software-outline-text pointer-events-none absolute -left-2 top-6 select-none text-[clamp(5rem,15vw,13rem)] font-black uppercase leading-none tracking-tighter"
      >
        Stack
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 max-w-3xl"
        >
          <p className="mb-4 font-mono text-[10px] font-black uppercase tracking-[0.24em] text-cyan-300">
            Tools and technologies
          </p>
          <h2 className="text-[clamp(2.7rem,7vw,5.8rem)] font-black uppercase leading-[0.92] tracking-[-0.045em] text-white">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-slate-400">
            The stack I use to design, build, and ship software products.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {skills.map((category, index) => {
              const Icon = iconMap[category.category] || Cpu;
              const isActive = activeCategory.category === category.category && viewMode === 'core';

              return (
                <motion.button
                  key={category.category}
                  type="button"
                  onClick={() => {
                    setActiveCategoryName(category.category);
                    setViewMode('core');
                  }}
                  aria-pressed={isActive}
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: index % 2 === 0 ? -42 : 42,
                          y: 34,
                          rotate: index % 2 === 0 ? -1.3 : 1.3,
                        }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.62, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={reduceMotion ? undefined : { y: -5 }}
                  className={`rounded-[1.6rem] border p-6 text-left transition ${
                    isActive
                      ? 'border-cyan-300/55 bg-cyan-400/[0.11] shadow-[0_24px_60px_rgba(8,145,178,0.2)]'
                      : 'border-white/10 bg-[#071423]/88 hover:border-cyan-300/35'
                  }`}
                >
                  <span
                    className={`mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border ${
                      isActive
                        ? 'border-cyan-300/40 bg-cyan-400/15 text-cyan-200'
                        : 'border-white/10 bg-white/[0.04] text-cyan-300'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="block text-xl font-black text-white">{category.category}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-slate-400">
                    {categoryDescriptions[category.category] || 'Practical tools used in production work.'}
                  </span>
                  <span className="mt-6 block font-mono text-[10px] font-black uppercase tracking-[0.18em] text-cyan-300">
                    {category.skills.length} skills
                  </span>
                </motion.button>
              );
            })}
          </div>

          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 54, y: 34 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card flex min-h-[520px] flex-col rounded-[1.8rem] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-6">
              <div className="flex items-center gap-4">
                <div className="rounded-2xl border border-cyan-300/30 bg-cyan-400/10 p-3 text-cyan-300">
                  <ActiveIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-mono text-[9px] font-black uppercase tracking-[0.22em] text-slate-500">
                    Current stack
                  </p>
                  <h3 className="mt-1 text-2xl font-black uppercase tracking-wide text-white sm:text-3xl">
                    {viewMode === 'aux' ? 'Additional Skills' : activeCategory.category}
                  </h3>
                </div>
              </div>
              <span className="hidden font-mono text-[10px] font-black uppercase tracking-[0.18em] text-cyan-300 sm:block">
                {visibleSkills.length} tools
              </span>
            </div>

            <p className="py-6 leading-relaxed text-slate-400">
              {viewMode === 'aux'
                ? 'Supporting tools, deployment workflows, and database technologies.'
                : categoryDescriptions[activeCategory.category] ||
                  'Practical tools used in production work.'}
            </p>

            <div className="flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeCategory.category}-${viewMode}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.28 }}
                  className="grid grid-cols-1 gap-3 min-[430px]:grid-cols-2"
                >
                  {visibleSkills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.36, delay: index * 0.035 }}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3.5 font-mono text-xs font-bold tracking-wide text-cyan-50"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.85)]" />
                      {skill}
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
              {[
                { mode: 'core' as const, label: 'Main Skills' },
                { mode: 'aux' as const, label: 'Additional Skills' },
              ].map((option) => (
                <button
                  key={option.mode}
                  type="button"
                  onClick={() => setViewMode(option.mode)}
                  aria-pressed={viewMode === option.mode}
                  className={`rounded-full px-4 py-3 font-mono text-[10px] font-black uppercase tracking-[0.16em] transition ${
                    viewMode === option.mode
                      ? 'bg-cyan-400 text-black'
                      : 'border border-white/12 text-slate-400 hover:border-cyan-300/40 hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
