import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { ItEmptyProjects, ItProjectCard } from './ItHome';

/** IT versions of /projects and /projects/:id — case-file archive, not a marquee. */

export function ItProjectsPage() {
  const { projects } = usePortfolio();
  const [filter, setFilter] = useState('ALL');
  const categories = useMemo(
    () => ['ALL', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))],
    [projects],
  );
  const shown = filter === 'ALL' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        <p className="text-xs tracking-[0.2em] text-amber-400/90">$ ls ./case-files --all</p>
        <h1 className="mt-2 text-4xl font-black uppercase tracking-tight text-emerald-50 sm:text-5xl">
          Case archive<span className="text-emerald-400">.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-100/60">
          Infrastructure work logged as case files: what was deployed, fixed or
          hardened, and the tools involved.
        </p>
      </motion.div>

      {projects.length === 0 ? (
        <div className="mt-10"><ItEmptyProjects /></div>
      ) : (
        <>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter case files">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={`border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ${
                  filter === c
                    ? 'border-emerald-400 bg-emerald-400 text-black'
                    : 'border-emerald-500/35 text-emerald-100/65 hover:border-emerald-400 hover:text-emerald-300'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <p className="mt-6 text-xs tracking-[0.18em] text-emerald-100/45">
            {shown.length} record{shown.length === 1 ? '' : 's'} returned
          </p>
          <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {shown.map((p) => (
              <ItProjectCard key={p.id} project={p} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="border border-emerald-500/25 bg-[#070b09]/90">
      <h2 className="border-b border-emerald-500/20 px-5 py-3 text-xs font-black uppercase tracking-[0.2em] text-amber-400/90">
        // {title}
      </h2>
      <ul className="space-y-2 px-5 py-4 text-sm leading-relaxed text-emerald-100/70">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-emerald-400">[+]</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ItProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { allProjects } = usePortfolio();
  const project = allProjects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="text-amber-400">$ cat case/{id}</p>
        <h1 className="mt-4 text-3xl font-black uppercase text-emerald-50">Record not found</h1>
        <p className="mt-3 text-sm text-emerald-100/60">No case file exists with that ID.</p>
        <Link
          to="/projects"
          className="mt-8 inline-flex items-center gap-2 border border-emerald-500/50 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-emerald-300 hover:bg-emerald-400 hover:text-black"
        >
          <ArrowLeft className="h-4 w-4" /> Back to archive
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6"
    >
      <Link to="/projects" className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-emerald-300 hover:text-amber-300">
        <ArrowLeft className="h-4 w-4" /> ../CASE-FILES
      </Link>

      <p className="mt-8 text-xs tracking-[0.2em] text-amber-400/90">
        CASE/{project.category || 'OPS'} — STATUS: LOGGED
      </p>
      <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight text-emerald-50 sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-emerald-100/70">{project.shortDescription}</p>

      {project.image && (
        <div className="mt-10 border border-emerald-500/30">
          <div className="border-b border-emerald-500/25 px-4 py-2 text-[11px] tracking-[0.16em] text-emerald-100/55">
            attachment: screenshot
          </div>
          <img src={project.image} alt={project.title} className="w-full object-cover" />
        </div>
      )}

      {project.longDescription && (
        <div className="mt-8 border border-emerald-500/25 bg-[#070b09]/90 p-6 leading-relaxed text-emerald-100/75 sm:p-8">
          <h2 className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-amber-400/90">// Report</h2>
          <p className="whitespace-pre-line">{project.longDescription}</p>
        </div>
      )}

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Block title="Scope / Features" items={project.features} />
        <Block title="Challenges" items={project.challenges} />
        <Block title="Resolution" items={project.solutions} />
        {project.technologies.length > 0 && (
          <div className="border border-emerald-500/25 bg-[#070b09]/90">
            <h2 className="border-b border-emerald-500/20 px-5 py-3 text-xs font-black uppercase tracking-[0.2em] text-amber-400/90">
              // Tools used
            </h2>
            <div className="flex flex-wrap gap-1.5 px-5 py-4">
              {project.technologies.map((t) => (
                <span key={t} className="border border-emerald-500/30 px-2.5 py-1 text-[11px] tracking-wider text-emerald-300/90">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {(project.liveDemo || project.github) && (
        <div className="mt-8 flex flex-wrap gap-3">
          {project.liveDemo && (
            <a href={project.liveDemo} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-400 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-black hover:bg-amber-400">
              Open link <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 border border-emerald-500/50 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-emerald-300 hover:bg-emerald-400/10">
              Repository <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}
