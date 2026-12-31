import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  image: string;
  images: string[];
  technologies: string[];
  features: string[];
  challenges: string[];
  solutions: string[];
  github: string;
  frontendRepo: string | null;
  backendRepo: string | null;
  liveDemo: string;
  category: string;
  featured: boolean;
  badge: string | null;
}

interface ProjectCardProps {
  project: Project;
  index?: number;
  onClick?: () => void;
}

/**
 * Editorial product card. Cards arrive from alternating offsets and settle
 * into the grid — an assembling motion, not a decorative orbit.
 */
export default function ProjectCard({ project, index = 0, onClick }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const fromLeft = index % 2 === 0;

  return (
    <motion.article
      initial={
        reduceMotion
          ? { opacity: 0 }
          : { opacity: 0, x: fromLeft ? -54 : 54, y: 42, rotate: fromLeft ? -1.4 : 1.4, scale: 0.97 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay: (index % 3) * 0.09, ease: [0.16, 1, 0.3, 1] }}
      className="group h-full"
    >
      <button
        type="button"
        onClick={onClick}
        className="flex h-full w-full flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#071423]/92 text-left shadow-[0_24px_60px_rgba(0,0,0,0.42)] transition duration-500 hover:-translate-y-1.5 hover:border-cyan-300/45 hover:shadow-[0_32px_80px_rgba(8,145,178,0.18)]"
        aria-label={`Open ${project.title}`}
      >
        <span className="relative block aspect-[16/10] overflow-hidden bg-[#0a1c30]">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-[#050b14]/72 via-transparent to-transparent" />
          {project.badge && (
            <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 font-mono text-[9px] font-black uppercase tracking-[0.16em] text-cyan-200 backdrop-blur">
              {project.badge}
            </span>
          )}
          <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur transition duration-300 group-hover:bg-cyan-400 group-hover:text-black">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </span>

        <span className="flex flex-1 flex-col p-6">
          <span className="mb-2 font-mono text-[10px] font-black uppercase tracking-[0.2em] text-cyan-300">
            {project.category}
          </span>
          <span className="text-xl font-black leading-tight text-white">{project.title}</span>
          <span className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">
            {project.shortDescription}
          </span>
          <span className="mt-auto flex flex-wrap gap-2 pt-6">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-slate-300"
              >
                {tech}
              </span>
            ))}
          </span>
        </span>
      </button>
    </motion.article>
  );
}
