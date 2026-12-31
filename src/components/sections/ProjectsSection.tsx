import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BeforeAfterSlider from '../common/BeforeAfterSlider';
import ProjectCard, { Project } from '../common/ProjectCard';
import { usePortfolio } from '../../context/PortfolioContext';

interface ProjectsSectionProps {
  onSelectProject?: (project: Project) => void;
  isModalOpen?: boolean;
}

const categories = ['All', 'Full Stack', 'Frontend', 'Featured'];

const ProjectsSection = ({ onSelectProject }: ProjectsSectionProps) => {
  const { projects } = usePortfolio();
  const [filter, setFilter] = useState('All');

  const filteredProjects = useMemo(
    () =>
      filter === 'All'
        ? projects
        : filter === 'Featured'
          ? projects.filter((p) => p.featured)
          : projects.filter((p) => p.category === filter),
    [filter, projects],
  );

  const comparisonProject =
    projects.find((p) => p.id === 'bnaa') || projects.find((p) => p.featured) || projects[0];

  return (
    <section id="projects" className="relative overflow-hidden bg-transparent py-24 md:py-32">
      <div
        aria-hidden="true"
        className="software-outline-text pointer-events-none absolute -left-3 top-8 select-none text-[clamp(5rem,15vw,13rem)] font-black uppercase leading-none tracking-tighter"
      >
        Work
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 max-w-3xl"
        >
          <p className="mb-4 font-mono text-[10px] font-black uppercase tracking-[0.24em] text-cyan-300">
            Selected software
          </p>
          <h2 className="text-[clamp(2.7rem,7vw,5.8rem)] font-black uppercase leading-[0.92] tracking-[-0.045em] text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg font-medium leading-relaxed text-slate-400">
            Selected full-stack products and platforms I have designed and built.
          </p>
        </motion.div>

        {comparisonProject && (
          <motion.div
            initial={{ opacity: 0, y: 46, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
            className="mb-16 grid items-center gap-8 lg:grid-cols-[0.78fr_1.22fr]"
          >
            <div>
              <p className="font-mono text-[10px] font-black uppercase tracking-[0.24em] text-cyan-300">
                From structure to product
              </p>
              <h3 className="mt-4 text-3xl font-black leading-tight text-white sm:text-4xl">
                Systems first.
                <span className="block text-slate-400">Interfaces people can use.</span>
              </h3>
              <p className="mt-5 leading-relaxed text-slate-400">
                Benaa turns contracts, claims, finance, and operations into one clear
                construction-management product. Drag the line to move from structure to
                the finished interface.
              </p>
            </div>
            <BeforeAfterSlider
              image={comparisonProject.image}
              title={comparisonProject.title.split(' – ')[0] || comparisonProject.title}
            />
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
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
                onClick={() => onSelectProject?.(project as Project)}
              />
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="mt-16 text-center"
        >
          <Link
            to="/projects"
            className="btn-outline inline-block rounded-full px-8 py-4 font-mono text-[11px] font-black uppercase tracking-[0.18em] text-cyan-300 hover:text-white"
          >
            View All Projects
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
