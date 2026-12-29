import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ItEmptyProjects, ItProjectCard } from './ItHome';
import { blurReveal, staggerParent, staggerChild, GlitchHeading, GlassCard } from './ItFx';

/** IT versions of /projects and /projects/:id — cinematic glass case files. */

export function ItProjectsPage() {
  const { projects } = usePortfolio();
  const [filter, setFilter] = useState('All');
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))],
    [projects],
  );
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 pb-28 pt-8 sm:px-6">
      <motion.div {...blurReveal}>
        <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-cyan-300">
          <span className="h-px w-10 bg-gradient-to-r from-cyan-300 to-transparent" />
          IT / Systems — Work
        </p>
        <GlitchHeading
          as="h1"
          text="Case files"
          className="mt-5 max-w-full break-words text-[clamp(2.4rem,13vw,4.5rem)] font-black uppercase leading-[0.95] tracking-tight text-white"
        />
        <p className="mt-5 max-w-2xl leading-relaxed text-sky-100/60">
          Infrastructure work, logged as cases: what was deployed, fixed or
          hardened, and the tools involved.
        </p>
      </motion.div>

      {projects.length === 0 ? (
        <motion.div {...blurReveal} className="mt-12">
          <ItEmptyProjects />
        </motion.div>
      ) : (
        <>
          <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Filter case files">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                  filter === c
                    ? 'bg-gradient-to-r from-cyan-300 to-blue-500 text-[#02101f] shadow-[0_10px_30px_rgba(34,211,238,0.3)]'
                    : 'border border-cyan-300/25 bg-white/[0.04] text-sky-100/70 backdrop-blur hover:border-cyan-300/60 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="mt-6 text-sm text-sky-100/45">
            {shown.length} case{shown.length === 1 ? '' : 's'}
          </p>
          <motion.div
            key={filter}
            {...staggerParent}
            initial="initial"
            animate="whileInView"
            className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {shown.map((p) => (
              <ItProjectCard key={p.id} project={p} />
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <motion.div variants={staggerChild}>
      <GlassCard className="h-full p-7">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.28em] text-cyan-300">{title}</h2>
        <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-sky-100/70">
          {items.map((item) => (
            <li key={item} className="flex gap-2.5">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </GlassCard>
    </motion.div>
  );
}

export function ItProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { allProjects } = usePortfolio();
  const project = allProjects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-28 text-center sm:px-6">
        <GlitchHeading
          as="h1"
          text="Not found"
          className="max-w-full break-words text-[clamp(2rem,11vw,3rem)] font-black uppercase tracking-tight text-white"
        />
        <p className="mt-4 text-sky-100/60">No case file exists with that ID.</p>
        <Link
          to="/projects"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 px-7 py-3.5 text-sm font-black text-[#02101f]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to case files
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-5xl px-4 pb-28 pt-8 sm:px-6"
    >
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> All case files
      </Link>

      <p className="mt-10">
        <span className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-200">
          {project.category || 'Systems'}
        </span>
      </p>
      <h1 className="mt-5 max-w-full break-words text-[clamp(2rem,10.5vw,3.75rem)] font-black leading-[1] tracking-tight text-white">
        {project.title}
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-sky-100/65">
        {project.shortDescription}
      </p>

      {project.image && (
        <div className="relative mt-12 overflow-hidden rounded-[2rem] border border-cyan-300/20 shadow-[0_30px_80px_rgba(2,6,23,0.6)]">
          <img src={project.image} alt={project.title} className="w-full object-cover" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020617]/60 via-transparent to-transparent" />
        </div>
      )}

      {project.longDescription && (
        <GlassCard className="mt-8 p-7 leading-relaxed text-sky-100/75 sm:p-9">
          <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.28em] text-cyan-300">
            The story
          </h2>
          <p className="whitespace-pre-line">{project.longDescription}</p>
        </GlassCard>
      )}

      <motion.div {...staggerParent} className="mt-8 grid gap-6 md:grid-cols-2">
        <Block title="Scope" items={project.features} />
        <Block title="Challenges" items={project.challenges} />
        <Block title="Resolution" items={project.solutions} />
        {project.technologies.length > 0 && (
          <motion.div variants={staggerChild}>
            <GlassCard className="h-full p-7">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.28em] text-cyan-300">
                Tools used
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-3.5 py-1.5 text-[13px] font-medium text-sky-100/85"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        )}
      </motion.div>

      {(project.liveDemo || project.github) && (
        <div className="mt-10 flex flex-wrap gap-3">
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 px-7 py-3.5 text-sm font-black text-[#02101f] shadow-[0_14px_40px_rgba(34,211,238,0.3)] transition-transform hover:scale-[1.03]"
            >
              Open link <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-white/[0.04] px-7 py-3.5 text-sm font-bold text-cyan-100 backdrop-blur transition-colors hover:bg-cyan-300/10"
            >
              Repository <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}
