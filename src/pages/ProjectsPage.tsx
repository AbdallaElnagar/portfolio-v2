import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard, { Project } from '../components/common/ProjectCard';
import { ProjectModal } from '../components/common/ProjectModal';
import { ItProjectsPage } from '../components/it/ItProjects';
import { usePortfolio } from '../context/PortfolioContext';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -18, transition: { duration: 0.3, ease: 'easeInOut' } },
};

const categories = ['All', 'Full Stack', 'Frontend', 'Featured'];

const SoftwareProjectsPage = () => {
  const { projects } = usePortfolio();
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(
    () =>
      filter === 'All'
        ? projects
        : filter === 'Featured'
          ? projects.filter((p) => p.featured)
          : projects.filter((p) => p.category === filter),
    [filter, projects],
  );

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="relative z-10 min-h-screen bg-transparent pb-24 pt-32"
    >
      <div
        aria-hidden="true"
        className="software-outline-text pointer-events-none absolute -left-2 top-20 select-none text-[clamp(5rem,15vw,13rem)] font-black uppercase leading-none tracking-tighter"
      >
        Work
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-3xl"
        >
          <p className="mb-4 font-mono text-[10px] font-black uppercase tracking-[0.24em] text-cyan-300">
            Software archive
          </p>
          <h1 className="text-[clamp(2.9rem,8vw,6.5rem)] font-black uppercase leading-[0.92] tracking-[-0.045em] text-white">
            All <span className="gradient-text">Projects</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-slate-400">
            Explore my full-stack applications, SaaS products, and software projects.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mb-12 flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-[#071423]/80 p-2 backdrop-blur sm:w-fit"
          aria-label="Filter projects"
        >
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={`rounded-xl px-5 py-2.5 font-mono text-[11px] font-black uppercase tracking-[0.16em] transition ${
                filter === category
                  ? 'bg-cyan-400 text-black shadow-[0_10px_28px_rgba(34,211,238,0.28)]'
                  : 'text-slate-400 hover:bg-white/[0.05] hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {filteredProjects.length === 0 ? (
          <p className="py-16 text-center font-mono text-sm uppercase tracking-widest text-slate-400">
            No projects in this track yet
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project as Project}
                index={idx}
                onClick={() => setSelectedProject(project as Project)}
              />
            ))}
          </div>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </motion.div>
  );
};

const ProjectsPage = () => {
  const { track } = usePortfolio();
  return track === 'it' ? <ItProjectsPage /> : <SoftwareProjectsPage />;
};

export default ProjectsPage;
