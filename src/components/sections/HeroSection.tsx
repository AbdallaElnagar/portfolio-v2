import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import MagneticButton from '../common/MagneticButton';
import { usePortfolio } from '../../context/PortfolioContext';

const PHRASES = [
  'scalable web systems',
  'reliable backend APIs',
  'clean software architectures',
  'performant cloud solutions',
];

const floatingCards = [
  {
    title: 'Benaa',
    label: 'Construction SaaS',
    image: '/images/Benaa.png',
    className: 'right-[4%] top-[16%] w-44 rotate-[4deg] xl:w-52',
    delay: 0.55,
    drift: 10,
  },
  {
    title: 'naja',
    label: 'Islamic app',
    image: '/images/Naja.png',
    className: 'bottom-[15%] right-[22%] w-36 -rotate-[5deg] xl:w-44',
    delay: 0.72,
    drift: -8,
  },
];

const HeroSection = () => {
  const { profile: personalInfo } = usePortfolio();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -72]);
  const ghostY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 54]);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(() => setPhraseIdx((p) => (p + 1) % PHRASES.length), 3800);
    return () => clearInterval(id);
  }, [reduceMotion]);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });

  const [firstName, ...restName] = personalInfo.name.split(' ');
  const lastName = restName.join(' ') || 'Elnagar';

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-transparent pb-20 pt-32 sm:pt-36"
    >
      {/* Giant ghost word behind the composition */}
      <motion.div
        aria-hidden="true"
        style={{ y: ghostY }}
        className="software-outline-text pointer-events-none absolute -right-4 top-24 select-none text-[clamp(7rem,22vw,21rem)] font-black uppercase leading-none tracking-tighter"
      >
        SW
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-cyan-300/25 to-transparent sm:left-8 lg:left-16"
      />

      {/* Floating real project cards (desktop composition) */}
      <motion.div style={{ y: cardsY }} className="pointer-events-none absolute inset-0 z-[1] hidden lg:block" aria-hidden="true">
        {floatingCards.map((card) => (
          <motion.figure
            key={card.title}
            initial={{ opacity: 0, y: 44, rotate: 0 }}
            animate={{ opacity: 1, y: [0, card.drift, 0] }}
            transition={{
              opacity: { delay: card.delay, duration: 0.7 },
              y: { delay: card.delay, duration: 6.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className={`absolute overflow-hidden rounded-[1.4rem] border border-white/15 bg-[#081626]/90 shadow-[0_28px_70px_rgba(0,0,0,0.55)] backdrop-blur ${card.className}`}
          >
            <img src={card.image} alt="" className="aspect-square w-full object-cover" />
            <figcaption className="flex items-center justify-between px-4 py-3">
              <span className="text-sm font-black text-white">{card.title}</span>
              <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-cyan-300">
                {card.label}
              </span>
            </figcaption>
          </motion.figure>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: [0, -7, 0] }}
          transition={{
            opacity: { delay: 0.88, duration: 0.7 },
            y: { delay: 0.88, duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="absolute bottom-[18%] right-[3%] w-48 rotate-[3deg] rounded-[1.4rem] border border-cyan-300/25 bg-gradient-to-br from-[#0a2a4a] to-[#06111f] p-5 shadow-[0_28px_70px_rgba(0,0,0,0.55)]"
        >
          <img src="/logo.png" alt="" className="mb-5 h-10 w-auto" />
          <p className="text-lg font-black leading-tight text-white">GMDware</p>
          <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-300">
            Build. Solve. Scale.
          </p>
        </motion.div>
      </motion.div>

      <div className="container relative z-[2] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-300/25 bg-cyan-300/[0.07] px-4 py-2 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-cyan-200"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Founder, GMDware
          </motion.p>

          <h1 className="font-black uppercase leading-[0.86] tracking-[-0.055em] text-white">
            <motion.span
              initial={{ opacity: 0, y: 54 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[clamp(3.7rem,12vw,9.5rem)]"
            >
              {firstName}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 54 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="gradient-text block text-[clamp(3.7rem,12vw,9.5rem)]"
            >
              {lastName}
            </motion.span>
          </h1>

          <motion.h2
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.48, duration: 0.6 }}
            className="mt-7 font-mono text-[clamp(0.78rem,1.8vw,1.12rem)] font-extrabold uppercase tracking-[0.24em] text-cyan-300"
          >
            Full Stack Software Engineer
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.6 }}
            className="mt-5 flex flex-wrap items-center gap-x-2.5 text-[clamp(1rem,2vw,1.22rem)] text-slate-300"
          >
            <span>Building</span>
            <span className="relative inline-flex h-[1.45em] min-w-[230px] items-center overflow-hidden sm:min-w-[300px]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={phraseIdx}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 130, damping: 17 }}
                  className="absolute inset-0 flex items-center font-bold text-white"
                >
                  {PHRASES[phraseIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.68, duration: 0.6 }}
            className="mt-5 max-w-xl text-[clamp(0.94rem,1.5vw,1.05rem)] leading-relaxed text-slate-400"
          >
            Founder of GMDware and a Full Stack Software Engineer building web platforms,
            SaaS products, and business systems for real users.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <MagneticButton
              onClick={() => scrollTo('projects')}
              className="btn-primary group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 font-mono text-[11px] font-black uppercase tracking-[0.18em] text-black"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton
              href="#contact"
              className="btn-outline inline-flex items-center justify-center rounded-full px-8 py-4 font-mono text-[11px] font-black uppercase tracking-[0.18em] text-cyan-300 hover:text-white"
            >
              Contact Me
            </MagneticButton>
          </motion.div>

          {/* Mobile project strip keeps the proof visible without crowding type */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.65 }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-3 lg:hidden"
          >
            {[
              { title: 'Benaa', image: '/images/Benaa.png' },
              { title: 'naja', image: '/images/Naja.png' },
            ].map((project) => (
              <figure
                key={project.title}
                className="overflow-hidden rounded-2xl border border-white/12 bg-[#081626]/90"
              >
                <img src={project.image} alt={project.title} className="aspect-square w-full object-cover" />
                <figcaption className="px-3 py-2 text-xs font-black text-white">{project.title}</figcaption>
              </figure>
            ))}
            <div className="flex flex-col justify-between rounded-2xl border border-cyan-300/25 bg-gradient-to-br from-[#0a2a4a] to-[#06111f] p-3">
              <img src="/logo.png" alt="AE" className="h-7 w-auto self-start" />
              <div>
                <p className="text-sm font-black text-white">GMDware</p>
                <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-cyan-300">
                  Build. Solve. Scale.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.button
            type="button"
            onClick={() => scrollTo('about')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15 }}
            className="group mt-14 inline-flex items-center gap-3 font-mono text-[10px] font-black uppercase tracking-[0.22em] text-slate-500 transition-colors hover:text-cyan-300"
          >
            Scroll to explore
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-current">
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
