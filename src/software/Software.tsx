import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Menu,
  Send,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { usePortfolio } from '../context/PortfolioContext';
import type { PortfolioProject } from '../lib/supabase';
import { experience, stats } from '../data/portfolioData';
import { Github, Linkedin, Twitter } from '../components/common/BrandIcons';
import './software.css';

/* ============================================================
   SOFTWARE IDENTITY — clean rebuild.
   One cohesive editorial system; IT track untouched.
   ============================================================ */

const NAV = [
  { name: 'Home', section: 'home' },
  { name: 'About', section: 'about' },
  { name: 'Skills', section: 'skills' },
  { name: 'Projects', section: 'projects' },
  { name: 'Experience', section: 'experience' },
  { name: 'Contact', section: 'contact' },
];

const EASE = [0.16, 1, 0.3, 1] as const;

/* Live, reversible scroll reveal: enters AND leaves with the scroll,
   so the page feels alive in both directions. Contact keeps Reveal. */
function Live({
  children,
  delay = 0,
  y = 56,
  x = 0,
  scale = 0.97,
  rotate = 0,
  className,
  amount = 0.22,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  rotate?: number;
  className?: string;
  amount?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, scale, rotate, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0, filter: 'blur(0px)' }}
      viewport={{ once: false, amount, margin: '-6% 0px -6% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      style={{ willChange: 'transform, opacity, filter' }}
    >
      {children}
    </motion.div>
  );
}

/* Continuous parallax tied to scroll position (scrubbed, both ways). */
function Parallax({
  children,
  speed = 60,
  className,
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const raw = useTransform(scrollYProgress, [0, 1], [speed, -speed]);
  const y = useSpring(raw, { stiffness: 90, damping: 26, mass: 0.4 });
  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { y, willChange: 'transform' }}>{children}</motion.div>
    </div>
  );
}

/* Oversized ghost word drifting sideways behind a section as you scroll. */
function GhostWord({ word, reverse = false }: { word: string; reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ['-4%', '6%'] : ['6%', '-4%']);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [0, 1, 1, 0]);
  if (reduce) return null;
  return (
    <div ref={ref} className="sw-ghost" aria-hidden="true">
      <motion.span style={{ x, opacity }}>{word}</motion.span>
    </div>
  );
}

/* Thin reading-progress bar under the header. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.35 });
  return <motion.div className="sw-progress" style={{ scaleX }} aria-hidden="true" />;
}

function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function scrollToSection(section: string) {
  const el = document.getElementById(section);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo({ top, behavior: 'smooth' });
}

/* ---------------- Header / Footer / Layout ---------------- */

function SoftwareHeader() {
  const { track, setTrack } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 420 && y > lastY + 4);
      if (y < lastY - 4 || y <= 420) setHidden(false);
      lastY = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') return;
    const observers = NAV.map(({ section }) => {
      const el = document.getElementById(section);
      if (!el) return null;
      const ob = new IntersectionObserver(
        (entries) => entries[0]?.isIntersecting && setActive(section),
        { rootMargin: '-38% 0px -52% 0px' },
      );
      ob.observe(el);
      return ob;
    });
    return () => observers.forEach((ob) => ob?.disconnect());
  }, [location.pathname]);

  const go = (e: React.MouseEvent, section: string) => {
    e.preventDefault();
    setMenuOpen(false);
    if (location.pathname === '/') {
      window.setTimeout(() => scrollToSection(section), 60);
    } else {
      navigate(`/#${section}`);
    }
  };

  return (
    <motion.header
      className={`sw-header${scrolled || menuOpen ? ' is-scrolled' : ''}`}
      animate={{ y: hidden && !menuOpen ? '-110%' : '0%' }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <ScrollProgress />
      <div className="sw-wrap sw-header-in">
        <Link to="/" className="sw-logo" aria-label="Abdalla Elnagar — home" onClick={(e) => go(e, 'home')}>
          <img src="/logo.png" alt="AE" />
        </Link>

        <nav className="sw-nav" aria-label="Software portfolio">
          {NAV.map((item) => (
            <a
              key={item.section}
              href={`/#${item.section}`}
              onClick={(e) => go(e, item.section)}
              className={location.pathname === '/' && active === item.section ? 'is-active' : ''}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="sw-header-actions">
          <div className="sw-track" role="tablist" aria-label="Portfolio track">
            {(
              [
                { value: 'software', label: 'SW' },
                { value: 'it', label: 'IT' },
              ] as const
            ).map(({ value, label }) => (
              <button
                key={value}
                role="tab"
                aria-selected={track === value}
                className={track === value ? 'is-active' : ''}
                onClick={() => setTrack(value)}
              >
                {track === value && (
                  <motion.span layoutId="swTrackPillClean" className="sw-track-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                )}
                <span>{label}</span>
              </button>
            ))}
          </div>
          <a href="/#contact" className="sw-cta" onClick={(e) => go(e, 'contact')}>
            Let&apos;s Talk <ArrowUpRight size={16} />
          </a>
          <button
            className="sw-burger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="sw-mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="sw-wrap">
              <nav aria-label="Mobile">
                {NAV.map((item, i) => (
                  <a key={item.section} href={`/#${item.section}`} onClick={(e) => go(e, item.section)}>
                    {item.name}
                    <small>0{i + 1}</small>
                  </a>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function SoftwareFooter() {
  const { profile } = usePortfolio();
  return (
    <footer className="sw-footer">
      <div className="sw-wrap sw-footer-in">
        <img src="/logo.png" alt="AE" />
        <p>
          © {new Date().getFullYear()} {profile.name} — Founder, GMDware
        </p>
        <nav aria-label="Footer">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <Link to="/projects">All Projects</Link>
        </nav>
      </div>
    </footer>
  );
}

export function SoftwareLayout() {
  useEffect(() => {
    document.documentElement.classList.add('sw-mode');
    return () => document.documentElement.classList.remove('sw-mode');
  }, []);
  return (
    <div className="sw">
      <SoftwareHeader />
      <main>
        <Outlet />
      </main>
      <SoftwareFooter />
    </div>
  );
}

/* ---------------- Hero ---------------- */

function MagneticLink({
  href,
  className,
  children,
  onClick,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      className={className}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 220, damping: 18, mass: 0.4 }}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        setOffset({ x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.32 });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
    >
      {children}
    </motion.a>
  );
}

function Hero() {
  const { profile, projects } = usePortfolio();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const reduce = useReducedMotion();
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const subY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const stripY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const cardY0 = useTransform(scrollYProgress, [0, 1], [0, -46]);
  const cardY1 = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const cardY2 = useTransform(scrollYProgress, [0, 1], [0, -78]);
  const cardYs = [cardY0, cardY1, cardY2];
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const skewRaw = useTransform(velocity, [-1600, 0, 1600], [2.2, 0, -2.2]);
  const marqueeSkew = useSpring(skewRaw, { stiffness: 120, damping: 30 });
  const benaa = projects.find((p) => p.id === 'bnaa');
  const naja = projects.find((p) => p.id === 'naja');

  const line = {
    hidden: { y: '110%' },
    show: (i: number) => ({
      y: '0%',
      transition: { duration: 1, delay: 0.12 + i * 0.14, ease: EASE },
    }),
  };

  return (
    <section id="home" className="sw-hero" ref={ref}>
      <div className="sw-wrap">
        <motion.div
          style={reduce ? undefined : { opacity: fadeOut }}
          className="sw-hero-meta"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span>
            <span className="dot">●</span> Available for projects &amp; roles
          </span>
          <span>{profile.location}</span>
          <span>Founder — GMDware</span>
        </motion.div>

        <motion.h1
          className="sw-display"
          aria-label={profile.name}
          style={reduce ? undefined : { y: titleY, scale: titleScale, opacity: fadeOut, transformOrigin: 'left center' }}
        >
          <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.06em', marginBottom: '-0.06em' }}>
            <motion.span className="row" variants={line} initial="hidden" animate="show" custom={0}>
              Abdalla
              <img className="sw-hero-photo" src="/images/abdalla.jpg" alt="" />
            </motion.span>
          </span>
          <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.08em' }}>
            <motion.span className="row outline" variants={line} initial="hidden" animate="show" custom={1}>
              Elnagar
            </motion.span>
          </span>
        </motion.h1>

        <motion.div className="sw-hero-sub" style={reduce ? undefined : { y: subY, opacity: fadeOut }}>
          <motion.p
            className="sw-hero-role"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.45, ease: EASE }}
          >
            Full Stack Software Engineer building{' '}
            <span className="sw-serif">products people actually use</span> — SaaS, platforms
            &amp; business systems.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.58, ease: EASE }}
          >
            <p className="sw-hero-desc">{profile.tagline}. From first sketch to deployed product, with real users on the other side.</p>
            <div className="sw-hero-actions">
              <MagneticLink
                href="/#projects"
                className="sw-btn sw-btn-solid"
                onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
              >
                View Projects <ArrowUpRight size={17} className="arr" />
              </MagneticLink>
              <MagneticLink
                href="/#contact"
                className="sw-btn sw-btn-ghost"
                onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
              >
                Start a Conversation
              </MagneticLink>
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="sw-hero-strip" style={{ y: stripY }}>
          {[
            benaa && (
              <figure className="sw-hero-card" key="benaa" style={{ margin: 0 }}>
                <img src={benaa.image} alt="Benaa construction management SaaS" />
                <figcaption>Benaa — Construction SaaS</figcaption>
              </figure>
            ),
            naja && (
              <figure className="sw-hero-card" key="naja" style={{ margin: 0 }}>
                <img src={naja.image} alt="naja Islamic app" />
                <figcaption>naja — Islamic App</figcaption>
              </figure>
            ),
            <div className="sw-hero-card sw-hero-card--type" key="gmdware">
              <span className="small">Software Studio</span>
              <span className="big">
                GMD
                <br />
                ware
              </span>
              <span className="small">Build. Solve. Scale.</span>
            </div>,
          ]
            .filter(Boolean)
            .map((card, i) => (
              <motion.div key={i} style={reduce ? undefined : { y: cardYs[i] }}>
                <motion.div
                  initial={{ opacity: 0, y: 60, rotate: i === 1 ? 1.5 : -1 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ duration: 0.95, delay: 0.65 + i * 0.13, ease: EASE }}
                >
                  {card}
                </motion.div>
              </motion.div>
            ))}
        </motion.div>
      </div>

      <motion.div className="sw-marquee" aria-hidden="true" style={reduce ? undefined : { skewX: marqueeSkew }}>
        <div className="sw-marquee-track">
          {[0, 1].map((copy) => (
            <span key={copy} style={{ display: 'contents' }}>
              {['SaaS Products', 'Web Platforms', 'Dashboards', 'Mobile Apps', 'APIs', 'Business Systems'].map((w) => (
                <span key={w}>
                  {w} <i>✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- About / Skills ---------------- */

function SectionHead({
  eyebrow,
  title,
  note,
}: {
  eyebrow: string;
  title: React.ReactNode;
  note?: string;
}) {
  return (
    <div className="sw-section-head">
      <Live y={64} scale={0.96} amount={0.35}>
        <span className="sw-eyebrow">{eyebrow}</span>
        <h2 className="sw-display">{title}</h2>
      </Live>
      {note && (
        <Live delay={0.12} y={40} x={36} amount={0.35}>
          <p>{note}</p>
        </Live>
      )}
    </div>
  );
}

function About() {
  const { profile } = usePortfolio();
  return (
    <section id="about" className="sw-section sw-live-section">
      <GhostWord word="About" />
      <div className="sw-wrap">
        <SectionHead
          eyebrow="About Me"
          title={
            <>
              Software that <span className="sw-serif">builds</span> businesses
            </>
          }
        />
        <div className="sw-about-grid">
          <div className="sw-about-sticky">
            <Live y={80} scale={0.94} rotate={-1.2} amount={0.25}>
              <div className="sw-about-photo">
                <Parallax speed={26} className="sw-about-parallax">
                  <img src="/images/abdalla.jpg" alt={profile.name} />
                </Parallax>
              </div>
            </Live>
          </div>
          <div>
            <Live y={48} amount={0.4}>
              <p className="sw-about-statement">
                I&apos;m Abdalla — founder of <span className="sw-serif">GMDware</span>, turning
                operational problems into clean, working software.
              </p>
            </Live>
            <Live delay={0.08} y={44} amount={0.4}>
              <p className="sw-about-bio">{profile.bio}</p>
            </Live>
            <div className="sw-stats">
              {stats.map((s, i) => (
                <Live key={s.label} delay={i * 0.09} y={42} scale={0.92} amount={0.5}>
                  <div className="sw-stat">
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                </Live>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const { skills } = usePortfolio();
  return (
    <section id="skills" className="sw-section sw-live-section" style={{ paddingTop: 0 }}>
      <GhostWord word="Skills" reverse />
      <div className="sw-wrap">
        <SectionHead
          eyebrow="Technical Skills"
          title={
            <>
              What I <span className="sw-serif">work</span> with
            </>
          }
          note="A full-stack toolkit — interface, server, data, and the infrastructure that ships it."
        />
        <div className="sw-skills">
          {skills.map((group, i) => (
            <Live key={group.category} delay={0.04} y={30} x={i % 2 ? 64 : -64} scale={0.985} amount={0.45}>
              <div className="sw-skill-row">
                <span className="idx">0{i + 1}</span>
                <h3>{group.category}</h3>
                <div className="sw-chips">
                  {group.skills.map((s) => (
                    <span className="sw-chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Live>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */

function ProjectRow({
  project,
  index,
  onOpen,
}: {
  project: PortfolioProject;
  index: number;
  onOpen: (p: PortfolioProject) => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-10%', '2%']);
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.04, 1.1]);
  const ghostY = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const textY = useTransform(scrollYProgress, [0, 1], [44, -44]);
  const reduce = useReducedMotion();

  return (
    <Live y={90} scale={0.95} rotate={index % 2 ? 0.7 : -0.7} amount={0.18} className="sw-project-wrap">
      <button type="button" className="sw-project" ref={ref} onClick={() => onOpen(project)} aria-label={`Open ${project.title}`}>
        <span className="sw-project-media">
          <motion.img
            src={project.image}
            alt={project.title}
            style={reduce ? undefined : { y: imgY, scale: imgScale }}
            loading="lazy"
          />
          <motion.span className="sw-project-ghost" style={reduce ? undefined : { y: ghostY }} aria-hidden="true">
            0{index + 1}
          </motion.span>
          {project.badge && <span className="sw-project-badge">{project.badge}</span>}
          <span className="sw-project-open">
            <ArrowUpRight size={20} />
          </span>
        </span>
        <motion.span className="sw-project-text" style={reduce ? undefined : { y: textY }}>
          <span className="sw-project-meta">
            0{index + 1} — {project.category}
          </span>
          <h3>{project.title}</h3>
          <p>{project.shortDescription}</p>
          <span className="sw-chips">
            {project.technologies.slice(0, 4).map((t) => (
              <span className="sw-chip" key={t}>
                {t}
              </span>
            ))}
          </span>
          <span className="sw-project-link">
            View Case Study <ArrowUpRight size={17} className="arr" />
          </span>
        </motion.span>
      </button>
    </Live>
  );
}

function Projects({ onOpen }: { onOpen: (p: PortfolioProject) => void }) {
  const { projects } = usePortfolio();
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const shown = featured.length ? featured : projects.slice(0, 4);
  return (
    <section id="projects" className="sw-section sw-live-section" style={{ paddingTop: 0 }}>
      <GhostWord word="Work" />
      <div className="sw-wrap">
        <SectionHead
          eyebrow="Featured Projects"
          title={
            <>
              Selected <span className="sw-serif">work</span>
            </>
          }
          note="Real products, built end to end — click any project for the full story."
        />
        <div className="sw-projects">
          {shown.map((p, i) => (
            <ProjectRow key={p.id} project={p} index={i} onOpen={onOpen} />
          ))}
        </div>
        <Live className="sw-projects-more" y={40} scale={0.94} amount={0.6}>
          <Link to="/projects" className="sw-btn sw-btn-ghost">
            View All Projects <ArrowUpRight size={17} className="arr" />
          </Link>
        </Live>
      </div>
    </section>
  );
}

/* ---------------- Experience ---------------- */

function fmtDate(d: string | null) {
  if (!d) return 'Present';
  const [y, m] = d.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[Number(m) - 1] ?? ''} ${y}`;
}

function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.45'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  return (
    <section id="experience" className="sw-section sw-live-section" style={{ paddingTop: 0 }}>
      <GhostWord word="Career" reverse />
      <div className="sw-wrap">
        <SectionHead
          eyebrow="Work Experience"
          title={
            <>
              The <span className="sw-serif">journey</span> so far
            </>
          }
        />
        <div className="sw-exp" ref={ref}>
          <motion.span
            className="sw-exp-progress"
            style={reduce ? undefined : { scaleY: lineScale }}
            aria-hidden="true"
          />
          {experience.map((job, i) => (
            <Live key={job.id} y={64} x={i % 2 ? 40 : -40} scale={0.97} amount={0.28}>
              <article className="sw-exp-row">
                <div className="sw-exp-when">
                  {fmtDate(job.startDate)} —{' '}
                  <span className={job.current ? 'now' : ''}>{fmtDate(job.endDate)}</span>
                  <br />
                  {job.location}
                </div>
                <div>
                  <h3>{job.position}</h3>
                  <p className="sw-exp-co">{job.company}</p>
                  <p>{job.description}</p>
                  <ul>
                    {job.achievements.slice(0, 4).map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                  <div className="sw-chips">
                    {job.technologies.map((t) => (
                      <span className="sw-chip" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Live>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */

function Contact() {
  const { profile } = usePortfolio();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    const openMailFallback = () => {
      const subject = encodeURIComponent(form.subject || 'Portfolio message');
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      toast.success('Opening your email app to send the message.');
      setForm({ name: '', email: '', subject: '', message: '' });
    };
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          _subject: `New Portfolio Message: ${form.subject}`,
          _captcha: 'false',
          _template: 'table',
        }),
      });
      clearTimeout(timeoutId);
      if (response.ok) {
        toast.success('Message sent successfully!');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        openMailFallback();
      }
    } catch {
      clearTimeout(timeoutId);
      openMailFallback();
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="sw-contact">
      <div className="sw-wrap">
        <Reveal>
          <span className="sw-eyebrow">Contact Me</span>
          <h2 className="sw-display">
            Let&apos;s <span className="sw-serif">talk</span>
          </h2>
        </Reveal>
        <div className="sw-contact-grid">
          <Reveal>
            <p className="sw-contact-lead">
              Have a product to build, a system to fix, or a role to fill? Tell me about it —
              I reply personally, usually within a day.
            </p>
            <div className="sw-contact-list">
              <a href={`mailto:${profile.email}`}>
                <span>Email</span>
                <b>{profile.email}</b>
              </a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                <span>Phone</span>
                <b>{profile.phone}</b>
              </a>
              <div>
                <span>Location</span>
                <b>{profile.location}</b>
              </div>
              <div>
                <span>Status</span>
                <b>Open to projects &amp; roles</b>
              </div>
            </div>
            <div className="sw-socials">
              <a href={profile.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={profile.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter / X">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <form className="sw-form" onSubmit={submit}>
              <h3>Send a message</h3>
              <p className="sub">Fill this in and it lands straight in my inbox.</p>
              <div className="sw-form-row">
                <div className="sw-field">
                  <label htmlFor="sw-name">Your name</label>
                  <input id="sw-name" name="name" value={form.name} onChange={change} required placeholder="Jane Smith" autoComplete="name" />
                </div>
                <div className="sw-field">
                  <label htmlFor="sw-email">Your email</label>
                  <input id="sw-email" name="email" type="email" value={form.email} onChange={change} required placeholder="jane@company.com" autoComplete="email" />
                </div>
              </div>
              <div className="sw-field">
                <label htmlFor="sw-subject">Subject</label>
                <input id="sw-subject" name="subject" value={form.subject} onChange={change} required placeholder="New project / opportunity" />
              </div>
              <div className="sw-field">
                <label htmlFor="sw-message">Message</label>
                <textarea id="sw-message" name="message" value={form.message} onChange={change} required placeholder="Tell me what you are building…" />
              </div>
              <button type="submit" className="sw-submit" disabled={sending}>
                {sending ? 'Sending…' : 'Send Message'} <Send size={17} />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Project modal ---------------- */

export function ProjectModal({
  project,
  onClose,
}: {
  project: PortfolioProject | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="sw-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            className="sw-modal"
            initial={{ opacity: 0, y: 70, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.985 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sw-modal-media">
              <img src={project.image} alt={project.title} />
              {project.badge && <span className="sw-project-badge">{project.badge}</span>}
            </div>
            <div className="sw-modal-body">
              <button className="sw-modal-close" onClick={onClose} aria-label="Close project" autoFocus>
                <X size={20} />
              </button>
              <span className="sw-project-meta">{project.category}</span>
              <h3>{project.title}</h3>
              <p className="desc">{project.longDescription}</p>

              <div className="sw-chips">
                {project.technologies.map((t) => (
                  <span className="sw-chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>

              {project.features?.length > 0 && (
                <>
                  <h4>Key Features</h4>
                  <ul>
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </>
              )}
              {project.challenges?.length > 0 && (
                <>
                  <h4>The Challenge</h4>
                  <ul>
                    {project.challenges.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </>
              )}
              {project.solutions?.length > 0 && (
                <>
                  <h4>The Solution</h4>
                  <ul>
                    {project.solutions.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </>
              )}

              <div className="sw-modal-actions">
                {project.liveDemo && (
                  <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="sw-btn sw-btn-solid">
                    Live Demo <ArrowUpRight size={17} className="arr" />
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="sw-btn sw-btn-ghost">
                    GitHub <ArrowUpRight size={17} className="arr" />
                  </a>
                )}
                <Link to={`/projects/${project.id}`} className="sw-btn sw-btn-ghost" onClick={onClose}>
                  Full Case Study
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Pages ---------------- */

export function SoftwareHome() {
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return undefined;
    const t = window.setTimeout(() => scrollToSection(location.hash.replace('#', '')), 120);
    return () => window.clearTimeout(t);
  }, [location.hash]);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects onOpen={setSelected} />
      <Experience />
      <Contact />
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
}

const FILTERS = ['All', 'Featured', 'SaaS', 'Mobile App', 'Full Stack', 'Frontend'];

export function SoftwareProjectsPage() {
  const { projects } = usePortfolio();
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<PortfolioProject | null>(null);

  const shown = useMemo(
    () =>
      filter === 'All'
        ? projects
        : filter === 'Featured'
          ? projects.filter((p) => p.featured)
          : projects.filter((p) => p.category === filter),
    [filter, projects],
  );

  return (
    <div className="sw-page">
      <div className="sw-wrap">
        <Live y={64} scale={0.96} amount={0.3}>
          <span className="sw-eyebrow">Software Archive</span>
          <h1 className="sw-display">
            All <span className="sw-serif">projects</span>
          </h1>
          <p className="lead">
            SaaS products, platforms, and full-stack applications — every one built end to end.
          </p>
        </Live>
        <div className="sw-filters" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} className={filter === f ? 'is-active' : ''} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        {shown.length === 0 ? (
          <p className="lead">No projects in this category yet.</p>
        ) : (
          <div className="sw-projects">
            {shown.map((p, i) => (
              <ProjectRow key={p.id} project={p} index={i} onOpen={setSelected} />
            ))}
          </div>
        )}
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export function SoftwareProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const { allProjects } = usePortfolio();
  const project = allProjects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="sw-page">
        <div className="sw-wrap">
          <span className="sw-eyebrow">Not Found</span>
          <h1 className="sw-display">
            Project <span className="sw-serif">missing</span>
          </h1>
          <p className="lead">This project does not exist or was moved.</p>
          <p style={{ marginTop: '2rem' }}>
            <Link to="/projects" className="sw-btn sw-btn-solid">
              <ArrowLeft size={17} /> Back to Projects
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="sw-page">
      <div className="sw-wrap">
        <Live y={56} scale={0.97} amount={0.3}>
          <Link to="/projects" className="sw-back">
            <ArrowLeft size={17} /> All Projects
          </Link>
          <h1 className="sw-display" style={{ fontSize: 'clamp(2.4rem, 6.5vw, 5.4rem)' }}>
            {project.title}
          </h1>
          <p className="lead">{project.shortDescription}</p>
        </Live>
        <Live delay={0.08} y={80} scale={0.95} amount={0.2}>
          <div className="sw-detail-media">
            <Parallax speed={30} className="sw-detail-parallax">
              <img src={project.image} alt={project.title} />
            </Parallax>
          </div>
        </Live>
        <div className="sw-detail-grid">
          <Live y={56} amount={0.15}>
            <div>
              <h2>Overview</h2>
              <p>{project.longDescription}</p>
              {project.features?.length > 0 && (
                <>
                  <h2>Key Features</h2>
                  <ul>
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </>
              )}
              {project.challenges?.length > 0 && (
                <>
                  <h2>The Challenge</h2>
                  <ul>
                    {project.challenges.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </>
              )}
              {project.solutions?.length > 0 && (
                <>
                  <h2>The Solution</h2>
                  <ul>
                    {project.solutions.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </Live>
          <Live delay={0.1} y={56} x={36} amount={0.2}>
            <aside className="sw-side-card">
              <dl>
                <div>
                  <dt>Category</dt>
                  <dd>{project.category}</dd>
                </div>
                {project.badge && (
                  <div>
                    <dt>Type</dt>
                    <dd>{project.badge}</dd>
                  </div>
                )}
                <div>
                  <dt>Stack</dt>
                  <dd>
                    <span className="sw-chips">
                      {project.technologies.map((t) => (
                        <span className="sw-chip" key={t}>
                          {t}
                        </span>
                      ))}
                    </span>
                  </dd>
                </div>
              </dl>
              {project.liveDemo && (
                <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="sw-btn sw-btn-solid">
                  Live Demo <ArrowUpRight size={17} className="arr" />
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="sw-btn sw-btn-ghost">
                  GitHub <ArrowUpRight size={17} className="arr" />
                </a>
              )}
              <a href="/#contact" className="sw-btn sw-btn-ghost">
                Build Something Similar <ArrowDown size={16} style={{ transform: 'rotate(-90deg)' }} />
              </a>
            </aside>
          </Live>
        </div>
      </div>
    </div>
  );
}
