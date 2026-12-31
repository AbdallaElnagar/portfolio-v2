import { motion, useReducedMotion } from 'framer-motion';
import { Cloud, Database, Download, Monitor, Server } from 'lucide-react';
import { personalInfo, stats } from '../../data/portfolioData';

const badges = [
  { text: 'Full Stack', icon: Monitor, className: '-left-3 top-8 sm:-left-8' },
  { text: 'Backend Systems', icon: Server, className: '-right-3 top-24 sm:-right-8' },
  { text: 'Database Design', icon: Database, className: '-left-3 bottom-28 sm:-left-8' },
  { text: 'Cloud & DevOps', icon: Cloud, className: '-right-3 bottom-10 sm:-right-8' },
];

const capabilities = [
  {
    icon: Monitor,
    title: 'Frontend Development',
    desc: 'Responsive, accessible interfaces with React, TypeScript, and modern UI components.',
  },
  {
    icon: Server,
    title: 'Backend & APIs',
    desc: 'Secure APIs and business logic with Node.js, Express, authentication, and SQL/NoSQL databases.',
  },
];

const AboutSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="relative overflow-hidden bg-transparent py-24 md:py-32">
      <div
        aria-hidden="true"
        className="software-outline-text pointer-events-none absolute right-0 top-6 select-none text-[clamp(5rem,15vw,13rem)] font-black uppercase leading-none tracking-tighter"
      >
        About
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 max-w-3xl"
        >
          <p className="mb-4 font-mono text-[10px] font-black uppercase tracking-[0.24em] text-cyan-300">
            Professional profile
          </p>
          <h2 className="text-[clamp(2.7rem,7vw,5.8rem)] font-black uppercase leading-[0.92] tracking-[-0.045em] text-white">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-slate-400">
            Founder of GMDware and a Full Stack Software Engineer focused on clear,
            reliable software products.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -56, rotate: -1.5 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[430px] px-5 sm:px-8"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-10 top-8 h-full rotate-[4deg] rounded-[2rem] border border-cyan-300/20 bg-cyan-400/[0.06]"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#081626] shadow-[0_34px_90px_rgba(0,0,0,0.52)]">
              <img
                src="/images/porfolio.webp"
                alt="Abdalla Elnagar"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050b14] via-[#050b14]/72 to-transparent px-6 pb-6 pt-20">
                <img src="/logo.png" alt="AE" className="mb-3 h-9 w-auto" />
                <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-cyan-200">
                  GMDware · Full Stack
                </p>
              </div>
            </div>

            {badges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.text}
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.55, delay: 0.18 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`absolute z-10 flex items-center gap-2 rounded-2xl border border-white/15 bg-[#071423]/94 px-3.5 py-2.5 font-mono text-[9px] font-black uppercase tracking-[0.14em] text-slate-200 shadow-2xl backdrop-blur ${badge.className}`}
                >
                  <span className="rounded-lg bg-cyan-400/12 p-1.5 text-cyan-300">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  {badge.text}
                </motion.div>
              );
            })}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
            className="space-y-8"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, x: 44 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
              }}
            >
              <h3 className="text-3xl font-black leading-tight text-white sm:text-5xl">
                Building <span className="gradient-text">Software Products</span>
              </h3>
              <p className="mt-5 leading-relaxed text-slate-300">{personalInfo.bio}</p>
            </motion.div>

            <div className="space-y-4">
              {capabilities.map((capability) => {
                const Icon = capability.icon;
                return (
                  <motion.div
                    key={capability.title}
                    variants={{
                      hidden: { opacity: 0, x: 44 },
                      visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                      },
                    }}
                    className="glass-card flex items-start gap-4 rounded-3xl p-5 transition hover:border-cyan-300/35"
                  >
                    <div className="shrink-0 rounded-2xl border border-white/10 bg-white/[0.05] p-3 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="mb-1 font-mono text-xs font-black uppercase tracking-[0.16em] text-white">
                        {capability.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-slate-400">{capability.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              variants={{
                hidden: { opacity: 0, x: 44 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
              }}
            >
              <a
                href="/Abdalla_Elnagar_cv.pdf"
                download
                className="btn-primary inline-flex items-center gap-2.5 rounded-full px-8 py-4 font-mono text-[11px] font-black uppercase tracking-[0.18em] text-black"
              >
                Download CV
                <Download className="h-4 w-4" />
              </a>
            </motion.div>
          </motion.div>
        </div>

        <div className="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 42, rotate: index % 2 ? 1.2 : -1.2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.62, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
              whileHover={reduceMotion ? undefined : { y: -5 }}
              className="glass-card rounded-3xl p-6 text-center"
            >
              <div className="mb-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                {stat.value}
              </div>
              <div className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
