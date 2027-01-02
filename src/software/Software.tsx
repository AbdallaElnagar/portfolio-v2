import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, } from 'framer-motion';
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


/* ---------------- Intro + scroll companion ----------------
   Opening moment: colour fields collide, the AE mark lands, an eagle
   cuts across, then the curtain splits into the hero. Fast + skippable. */

function EagleMark({ className = '' }: { className?: string }) {
  return (
    <svg className={`sw-eagle-svg ${className}`} viewBox="0 0 120 72" fill="none" aria-hidden="true">
      <path className="wing wing-l" d="M58 34C42 14 22 6 4 10c10 4 16 10 20 18-6-1-12 0-18 3 14 8 32 10 50 6l2-3Z" fill="currentColor" />
      <path className="wing wing-r" d="M62 34c16-20 36-28 54-24-10 4-16 10-20 18 6-1 12 0 18 3-14 8-32 10-50 6l-2-3Z" fill="currentColor" opacity="0.82" />
      <path d="M60 24c5 0 9 4 9 10 0 10-4 20-9 28-5-8-9-18-9-28 0-6 4-10 9-10Z" fill="currentColor" />
      <path d="M60 18l10 5-8 3-2 6-3-7-8-2 7-5h4Z" fill="#f3f0e9" />
      <path d="M68 21l9 2-8 5-1-7Z" fill="#e8a33d" />
      <path d="M52 58l8 10 8-10-8 3-8-3Z" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) { onDone(); return undefined; }
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(onDone, 2050);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') onDone(); };
    window.addEventListener('keydown', onKey);
    return () => { window.clearTimeout(t); window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onDone, reduce]);

  if (reduce) return null;
  const name = 'ABDALLA ELNAGAR';
  return (
    <motion.div
      className="sw-intro"
      role="dialog" aria-label="Intro animation"
      initial={{ clipPath: 'inset(0 0 0 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.72, ease: EASE } }}
      onClick={onDone}
    >
      <motion.span className="sw-intro-blob blob-blue"
        initial={{ x: '-62vw', y: '-38vh', scale: 0.55 }}
        animate={{ x: '-13vw', y: '-6vh', scale: 1 }}
        transition={{ duration: 0.82, ease: [0.7, 0, 0.2, 1] }} />
      <motion.span className="sw-intro-blob blob-ink"
        initial={{ x: '62vw', y: '40vh', scale: 0.5 }}
        animate={{ x: '13vw', y: '7vh', scale: 1 }}
        transition={{ duration: 0.82, ease: [0.7, 0, 0.2, 1] }} />
      <motion.span className="sw-intro-blob blob-amber"
        initial={{ x: '55vw', y: '-42vh', scale: 0.35 }}
        animate={{ x: '4vw', y: '-13vh', scale: 0.72 }}
        transition={{ duration: 0.78, delay: 0.06, ease: [0.7, 0, 0.2, 1] }} />
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="sw-intro-ring"
          initial={{ scale: 0.25, opacity: 0 }}
          animate={{ scale: 1 + i * 0.55, opacity: [0, 0.55, 0] }}
          transition={{ duration: 0.95, delay: 0.72 + i * 0.13, ease: 'easeOut' }} />
      ))}
      <motion.div className="sw-intro-eagle"
        initial={{ x: '-58vw', y: '16vh', rotate: -7, opacity: 0 }}
        animate={{ x: '58vw', y: '-18vh', rotate: 5, opacity: [0, 1, 1, 0.9] }}
        transition={{ duration: 1.55, delay: 0.38, ease: [0.45, 0, 0.25, 1] }}>
        <EagleMark />
      </motion.div>
      <div className="sw-intro-center">
        <motion.img src="/logo.png" alt="AE" className="sw-intro-logo"
          initial={{ scale: 2.6, opacity: 0, rotate: -7, filter: 'blur(10px)' }}
          animate={{ scale: 1, opacity: 1, rotate: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.72, delay: 0.68, ease: EASE }} />
        <div className="sw-intro-name" aria-hidden="true">
          {name.split('').map((ch, i) => (
            <motion.span key={i}
              initial={{ y: 34, opacity: 0, rotate: i % 2 ? 7 : -7 }}
              animate={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.55, delay: 0.95 + i * 0.035, ease: EASE }}>
              {ch === ' ' ? '\u00A0' : ch}
            </motion.span>
          ))}
        </div>
        <motion.p className="sw-intro-tag"
          initial={{ opacity: 0, letterSpacing: '0.65em' }}
          animate={{ opacity: 1, letterSpacing: '0.34em' }}
          transition={{ duration: 0.7, delay: 1.35, ease: EASE }}>
          BUILD · SOLVE · SCALE
        </motion.p>
      </div>
      <button type="button" className="sw-intro-skip" onClick={(e) => { e.stopPropagation(); onDone(); }}>
        Skip intro
      </button>
    </motion.div>
  );
}

/* A small eagle that travels the page with the scroll: it drifts from
   side to side, banks into its turns, and flaps faster the faster you
   scroll. Decorative only — never blocks content. */
function ScrollEagle() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 22, mass: 0.6 });
  const x = useTransform(smooth, [0, 0.16, 0.34, 0.52, 0.7, 0.86, 1],
    ['72vw', '8vw', '78vw', '10vw', '74vw', '12vw', '68vw']);
  const y = useTransform(smooth, [0, 1], ['12vh', '78vh']);
  const rotate = useTransform(smooth, [0, 0.16, 0.34, 0.52, 0.7, 0.86, 1],
    [10, -14, 12, -14, 12, -12, 8]);
  const scaleX = useTransform(smooth, [0, 0.15, 0.17, 0.33, 0.35, 0.51, 0.53, 0.69, 0.71, 0.85, 0.87, 1],
    [-1, -1, 1, 1, -1, -1, 1, 1, -1, -1, 1, 1]);
  const opacity = useTransform(smooth, [0, 0.03, 0.94, 1], [0, 0.92, 0.92, 0.35]);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const flap = useTransform(velocity, [-2200, 0, 2200], [0.32, 1.15, 0.32]);
  const flapSmooth = useSpring(flap, { stiffness: 90, damping: 24 });
  const [flapDur, setFlapDur] = useState(1.15);
  useEffect(() => flapSmooth.on('change', (v) => setFlapDur(Math.max(0.3, Math.min(1.2, v)))), [flapSmooth]);
  if (reduce) return null;
  return (
    <motion.div className="sw-scroll-eagle" aria-hidden="true"
      style={{ x, y, rotate, scaleX, opacity, ['--flap' as string]: `${flapDur}s` }}>
      <span className="sw-eagle-trail" />
      <EagleMark />
    </motion.div>
  );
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


/* Distinct scroll bridges between every pair of sections. */
function SectionTransition({ variant }: { variant: 'about' | 'skills' | 'experience' | 'contact' }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 85, damping: 26, mass: 0.45 });
  const leftX = useTransform(smooth, [0, 1], ['-9%', '5%']);
  const rightX = useTransform(smooth, [0, 1], ['9%', '-5%']);
  const archScale = useTransform(smooth, [0, 1], [0.72, 1.08]);
  const archY = useTransform(smooth, [0, 1], [70, -20]);
  const fanRotate = useTransform(smooth, [0, 1], [-16, 16]);
  const fanY = useTransform(smooth, [0, 1], [80, -30]);
  const pathLength = useTransform(smooth, [0.08, 0.92], [0, 1]);
  const dotX = useTransform(smooth, [0, 1], ['4%', '92%']);
  const dotY = useTransform(smooth, [0, 0.35, 0.65, 1], [18, -34, 28, -12]);
  const ringScale = useTransform(smooth, [0, 1], [0.45, 1.25]);
  const ringOpacity = useTransform(smooth, [0, 0.45, 1], [0.15, 0.75, 0.25]);
  const talkY = useTransform(smooth, [0, 1], [90, -24]);
  const talkSpacing = useTransform(smooth, [0, 1], ['0em', '0.08em']);
  const st = (v: any) => (reduce ? undefined : v);
  return (
    <div ref={ref} className={`sw-transition is-${variant}`} aria-hidden="true">
      {variant === 'about' && <>
        <motion.span className="sw-transition-arch" style={st({ scale: archScale, y: archY })} />
        <motion.div className="sw-transition-words is-top" style={st({ x: leftX })}><span>HOME</span><i>→</i><b>ABOUT</b></motion.div>
        <motion.div className="sw-transition-words is-bottom" style={st({ x: rightX })}><b>BUILD</b><i>·</i><span>SOLVE</span><i>·</i><b>SCALE</b></motion.div>
      </>}
      {variant === 'skills' && <>
        <motion.div className="sw-transition-fan" style={st({ rotate: fanRotate, y: fanY })}>
          {['◆','●','▲','■','◆'].map((suit, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}><i>{suit}</i><b>{['FE','BE','DO','DB','AE'][i]}</b></span>)}
        </motion.div>
        <div className="sw-transition-label"><span>ABOUT</span><i>↓</i><b>SKILLS</b></div>
      </>}
      {variant === 'experience' && <>
        <svg className="sw-transition-path" viewBox="0 0 1200 260" preserveAspectRatio="none">
          <path d="M-20 190 C 180 40, 330 250, 540 120 S 920 20, 1220 150" />
          <motion.path className="is-glow" d="M-20 190 C 180 40, 330 250, 540 120 S 920 20, 1220 150" style={st({ pathLength })} />
        </svg>
        <motion.span className="sw-transition-dot" style={st({ left: dotX, y: dotY })} />
        <div className="sw-transition-label is-dark"><span>PROJECTS</span><i>→</i><b>EXPERIENCE</b></div>
      </>}
      {variant === 'contact' && <>
        {[0,1,2].map(i => <motion.span key={i} className="sw-transition-ring" style={st({ scale: ringScale, opacity: ringOpacity, width: `${13 + i * 9}rem`, height: `${13 + i * 9}rem` })} />)}
        <motion.div className="sw-transition-talk" style={st({ y: talkY, letterSpacing: talkSpacing })}>LET&apos;S <span>talk</span></motion.div>
        <div className="sw-transition-label is-dark is-contact"><span>EXPERIENCE</span><i>↓</i><b>CONTACT</b></div>
      </>}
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

function Hero({ started = true }: { started?: boolean }) {
  const { profile } = usePortfolio();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const reduce = useReducedMotion();
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const subY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const skewRaw = useTransform(velocity, [-1600, 0, 1600], [2.2, 0, -2.2]);
  const marqueeSkew = useSpring(skewRaw, { stiffness: 120, damping: 30 });

  const line = {
    hidden: { y: '110%' },
    show: (i: number) => ({
      y: '0%',
      transition: { duration: 1, delay: 0.12 + i * 0.14, ease: EASE },
    }),
  };

  return (
    <section id="home" className="sw-hero" ref={ref}>
      <div className="sw-hero-shell">
        <div className="sw-hero-panel">
          <span className="sw-hero-glow" aria-hidden="true" />
          <span className="sw-hero-grid-lines" aria-hidden="true" />
          <span className="sw-hero-ghost" aria-hidden="true">AE</span>
      <div className="sw-hero-grid">
        <div className="sw-hero-copy">
          <motion.h1
            className="sw-display"
            aria-label={profile.name}
            style={reduce ? undefined : { y: titleY, scale: titleScale, opacity: fadeOut, transformOrigin: 'left center' }}
          >
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.06em', marginBottom: '-0.06em' }}>
              <motion.span className="row" variants={line} initial="hidden" animate={started ? "show" : "hidden"} custom={0}>
                Abdalla
              </motion.span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.08em' }}>
              <motion.span className="row outline" variants={line} initial="hidden" animate={started ? "show" : "hidden"} custom={1}>
                Elnagar
              </motion.span>
            </span>
          </motion.h1>

          <motion.div className="sw-hero-sub" style={reduce ? undefined : { y: subY, opacity: fadeOut }}>
            <motion.p
              className="sw-hero-role"
              initial={{ opacity: 0, y: 24 }}
              animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.85, delay: 0.45, ease: EASE }}
            >
              Full Stack Software Engineer building{' '}
              <span className="sw-serif">products people actually use</span> — SaaS, platforms
              &amp; business systems.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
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
        </div>

        <motion.figure
          className="sw-hero-portrait"
          initial={{ opacity: 0, y: 70, scale: 0.96, filter: 'blur(10px)' }}
          animate={started ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' } : { opacity: 0, y: 70, scale: 0.96, filter: 'blur(10px)' }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
          whileHover={reduce ? undefined : { scale: 1.015, rotate: -0.6 }}
        >
          <span className="sw-hero-portrait-frame" aria-hidden="true" />
          <span className="sw-hero-portrait-media">
            <img src="/images/abdalla.jpg" alt={profile.name} />
            <span className="sw-hero-portrait-shade" aria-hidden="true" />
            <figcaption>
              <span>
                <small>Full Stack Software Engineer</small>
                <b>Founder, GMDware</b>
              </span>
              <i>SW</i>
            </figcaption>
          </span>
        </motion.figure>
      </div>
        </div>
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

function About() {
  const { profile } = usePortfolio();
  return (
    <section id="about" className="sw-about3">
      <span className="sw-about3-ghost" aria-hidden="true">ABOUT</span>
      <div className="sw-about3-in">
        <Live y={40} amount={0.4}>
          <div className="sw-about3-top">
            <span className="sw-eyebrow">About Me</span>
            <span className="sw-about3-place">Cairo, Egypt — Founder, GMDware</span>
          </div>
        </Live>
        <div className="sw-about3-grid">
          <Live y={70} x={-50} rotate={-2} amount={0.3} className="sw-about3-photo-live">
            <figure className="sw-about3-photo">
              <span className="sw-about3-ring" aria-hidden="true" />
              <img src="/images/abdalla-about.jpg" alt={profile.name} />
              <figcaption>Abdalla Elnagar <i>SW</i></figcaption>
              <span className="sw-about3-stamp" aria-hidden="true">BUILD · SOLVE · SCALE ·</span>
            </figure>
          </Live>
          <div className="sw-about3-copy">
            <Live y={56} amount={0.35}>
              <h2 className="sw-display sw-about3-title">Software that <span className="sw-serif">builds</span> businesses<span className="sw-about3-dot">.</span></h2>
            </Live>
            <Live y={44} amount={0.4}>
              <p className="sw-about3-statement">I&apos;m Abdalla — founder of <span className="sw-serif">GMDware</span>, turning operational problems into clean, working software.</p>
            </Live>
            <Live delay={0.08} y={40} amount={0.4}>
              <p className="sw-about3-bio">{profile.bio}</p>
            </Live>
            <div className="sw-about3-rows">
              {[['Build','From first sketch to deployed product.'],['Solve','Real operational problems, not demos.'],['Scale','Systems ready for real users.']].map(([word,line],i)=>(
                <Live key={word} delay={i*0.09} x={44} amount={0.5}>
                  <div className="sw-about3-row"><span>0{i+1}</span><b>{word}</b><p>{line}</p><i aria-hidden="true">→</i></div>
                </Live>
              ))}
            </div>
          </div>
        </div>
        <div className="sw-about3-stats">
          {stats.map((st,i)=>(
            <Live key={st.label} delay={i*0.07} y={30} amount={0.5}>
              <div className="sw-about3-stat"><b>{st.value}</b><span>{st.label}</span></div>
            </Live>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const { skills } = usePortfolio();
  const reduce = useReducedMotion();
  const arenaRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState('All');
  const [seed, setSeed] = useState(1);
  const [tidy, setTidy] = useState(false);
  const [flipped, setFlipped] = useState<string | null>(null);
  const [cols, setCols] = useState(6);
  const notes: Record<string, string> = {
    Frontend: 'Interfaces people understand at a glance.',
    Backend: 'APIs and logic that stay clean as products grow.',
    DevOps: 'From commit to production, automated.',
    Databases: 'Data modeled for real operations.',
  };
  const suits: Record<string, string> = { Frontend: '◆', Backend: '●', DevOps: '▲', Databases: '■' };
  useEffect(() => {
    const onResize = () => setCols(window.innerWidth < 700 ? 3 : window.innerWidth < 1024 ? 5 : 6);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  const deck = useMemo(() => {
    const cards = skills.flatMap((g) => g.skills.map((skill) => ({ skill, category: g.category })));
    const visible = filter === 'All' ? cards : cards.filter((c) => c.category === filter);
    // deterministic shuffle so every "Shuffle" deals a fresh table
    const rand = (n: number) => {
      const x = Math.sin(seed * 999 + n * 131) * 10000;
      return x - Math.floor(x);
    };
    return visible
      .map((c, i) => ({ ...c, key: `${c.category}-${c.skill}`, r: rand(i + 1), jx: rand(i + 31), jy: rand(i + 57) }))
      .sort((a, b) => a.r - b.r);
  }, [skills, filter, seed]);
  const rows = Math.max(1, Math.ceil(deck.length / cols));
  const all = skills.flatMap((g) => g.skills);
  if (!skills.length) return null;
  return (
    <section id="skills" className="sw-skills4">
      <div className="sw-skills4-in">
        <Live y={44} amount={0.4}>
          <div className="sw-skills4-top">
            <span className="sw-eyebrow">Technical Skills</span>
            <span className="sw-skills4-hint">Drag the cards · double-tap to flip · shuffle the deck</span>
          </div>
        </Live>
        <Live y={64} scale={0.97} amount={0.35}>
          <h2 className="sw-display sw-skills4-title">
            Pick a card<span className="sw-skills4-dot">,</span> <span className="sw-serif">any card</span>
            <span className="sw-skills4-dot">.</span>
          </h2>
        </Live>
        <div className="sw-skills4-controls" role="tablist" aria-label="Skill categories">
          {['All', ...skills.map((g) => g.category)].map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`sw-skills4-chip${filter === cat ? ' is-active' : ''}`}
              onClick={() => { setFilter(cat); setFlipped(null); }}
            >
              {cat !== 'All' && <i aria-hidden="true">{suits[cat]}</i>} {cat}
            </button>
          ))}
          <span className="sw-skills4-spacer" />
          <button type="button" className="sw-skills4-action" onClick={() => setSeed((v) => v + 1)}>
            Shuffle deck
          </button>
          <button type="button" className="sw-skills4-action is-ghost" onClick={() => setTidy((v) => !v)}>
            {tidy ? 'Scatter' : 'Tidy up'}
          </button>
        </div>
        <div
          ref={arenaRef}
          className="sw-skills4-arena"
          style={{ height: `calc(${rows} * var(--sw-card-row))` }}
        >
          <span className="sw-skills4-arena-word" aria-hidden="true">PLAY</span>
          <AnimatePresence>
            {deck.map((card, i) => {
              const col = i % cols;
              const row = Math.floor(i / cols);
              const left = ((col + 0.5) / cols) * 100;
              const top = ((row + 0.5) / rows) * 100;
              const rot = tidy || reduce ? 0 : (card.jx - 0.5) * 16;
              const jx = tidy || reduce ? 0 : (card.jx - 0.5) * 34;
              const jy = tidy || reduce ? 0 : (card.jy - 0.5) * 26;
              const isFlipped = flipped === card.key;
              return (
                <motion.div
                  key={`${seed}-${card.key}`}
                  className="sw-skills4-cardwrap"
                  style={{ left: `calc(${left}% + ${jx}px - var(--sw-card-w) / 2)`, top: `calc(${top}% + ${jy}px - var(--sw-card-h) / 2)`, zIndex: isFlipped ? 40 : i + 1 }}
                  initial={reduce ? false : { opacity: 0, scale: 0.35, rotate: rot * 4, x: (50 - left) * 7, y: (50 - top) * 5 }}
                  animate={{ opacity: 1, scale: 1, rotate: rot, x: 0, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.4, rotate: -rot * 2 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20, delay: Math.min(i * 0.035, 0.6) }}
                  drag={!reduce}
                  dragConstraints={arenaRef}
                  dragElastic={0.14}
                  dragMomentum={false}
                  whileDrag={{ scale: 1.1, rotate: 0, zIndex: 60, cursor: 'grabbing' }}
                  whileHover={reduce ? undefined : { scale: 1.09, rotate: rot * 0.25, y: -10, zIndex: 50 }}
                  onDoubleClick={() => setFlipped(isFlipped ? null : card.key)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${card.skill}, ${card.category}. Double tap to flip.`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setFlipped(isFlipped ? null : card.key);
                    }
                  }}
                >
                  <motion.div
                    className="sw-skills4-float"
                    animate={reduce || tidy ? undefined : { y: [0, -7, 0], rotate: [0, rot * 0.12, 0] }}
                    transition={{ duration: 3 + card.jy * 2.4, repeat: Infinity, ease: 'easeInOut', delay: card.jx * 1.6 }}
                  >
                    <motion.div
                      className={`sw-skills4-card is-${card.category.toLowerCase()}`}
                      animate={{ rotateY: isFlipped ? 180 : 0 }}
                      transition={{ type: 'spring', stiffness: 240, damping: 22 }}
                    >
                      <span className="sw-skills4-face sw-skills4-front"><span className="sw-skills4-shine" aria-hidden="true" /><span className="sw-skills4-idx" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                        <span className="sw-skills4-corner">
                          <b>{card.skill.slice(0, 1)}</b>
                          <i aria-hidden="true">{suits[card.category]}</i>
                        </span>
                        <span className="sw-skills4-suit" aria-hidden="true">{suits[card.category]}</span>
                        <b className="sw-skills4-name" style={card.skill.length > 10 ? { fontSize: '.84rem' } : undefined}>{card.skill}</b>
                        <small>{card.category}</small>
                        <span className="sw-skills4-corner is-bottom">
                          <b>{card.skill.slice(0, 1)}</b>
                          <i aria-hidden="true">{suits[card.category]}</i>
                        </span>
                      </span>
                      <span className="sw-skills4-face sw-skills4-back"><span className="sw-skills4-shine" aria-hidden="true" />
                        <small>{card.category}</small>
                        <b>{card.skill}</b>
                        <p>{notes[card.category] ?? 'Production-proven, shipped with real users.'}</p>
                        <i aria-hidden="true">AE</i>
                      </span>
                    </motion.div>
                  </motion.div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        <p className="sw-skills4-count">
          {deck.length} cards on the table — every one shipped in a real product.
        </p>
      </div>
      <div className="sw-skills4-marquee" aria-hidden="true">
        <div className="sw-skills4-marquee-track">
          {[0, 1].map((copy) => (
            <span key={copy} className="sw-skills4-marquee-set">
              {all.map((skill) => (
                <span key={`${copy}-${skill}`}>{skill}<i>✦</i></span>
              ))}
            </span>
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
  const reveal = useTransform(scrollYProgress, [0.02, 0.38], index % 2 ? [100, 0] : [0, 0]);
  const revealR = useTransform(scrollYProgress, [0.02, 0.38], index % 2 ? [0, 0] : [100, 0]);
  const mediaClip = useTransform([reveal, revealR], ([l, r]: number[]) => `inset(0% ${r}% 0% ${l}%)`);
  const reduce = useReducedMotion();

  return (
    <Live y={36} x={index % 2 ? 150 : -150} scale={0.97} rotate={index % 2 ? 1.1 : -1.1} amount={0.16} className="sw-project-wrap">
      <button type="button" className="sw-project" ref={ref} onClick={() => onOpen(project)} aria-label={`Open ${project.title}`}>
        <motion.span className="sw-project-media" style={reduce ? undefined : { clipPath: mediaClip }}>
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
        </motion.span>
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
  const [active, setActive] = useState(0);
  const dragX = useRef<number | null>(null);
  const dragged = useRef(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start end', 'start start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.4 });
  const bridgeX = useTransform(smooth, [0, 1], ['-7%', '7%']);
  const bridgePillY = useTransform(smooth, [0, 1], [-46, 64]);
  const bridgePillRotate = useTransform(smooth, [0, 1], [-14, 14]);
  const sectionClip = useTransform(smooth, [0.25, 1], ['inset(5% 4.5% 0% 4.5% round 44px)', 'inset(0% 0% 0% 0% round 0px)']);
  const headX = useTransform(smooth, [0.35, 1], [-90, 0]);
  const headOpacity = useTransform(smooth, [0.35, 0.9], [0, 1]);
  const stageY = useTransform(smooth, [0.4, 1], [110, 0]);
  const stageScale = useTransform(smooth, [0.4, 1], [0.92, 1]);
  const stageRotate = useTransform(smooth, [0.4, 1], [7, 0]);
  const total = projects.length;
  const go = (dir: number) => setActive((a) => (a + dir + total) % total);
  if (!total) return null;
  return (
    <div ref={wrapRef} className="sw-skills-projects">
      <div className="sw-bridge" aria-hidden="true">
        <motion.div className="sw-bridge-track" style={reduce ? undefined : { x: bridgeX }}>
          <span>SKILLS</span><i>→</i><span className="is-solid">PROJECTS</span><i>→</i><span>SKILLS</span><i>→</i><span className="is-solid">PROJECTS</span>
        </motion.div>
        <span className="sw-bridge-line" />
        <motion.span className="sw-bridge-pill" style={reduce ? undefined : { y: bridgePillY, rotate: bridgePillRotate }}>↓</motion.span>
      </div>
    <motion.section id="projects" className="sw-section sw-showcase" style={reduce ? undefined : { clipPath: sectionClip }}>
      <div className="sw-wrap">
        <motion.div className="sw-showcase-head" style={reduce ? undefined : { x: headX, opacity: headOpacity }}>
          <h2><span className="sw-showcase-script">Selected</span>Projects<span className="sw-showcase-dot">.</span></h2>
          <a className="sw-showcase-github" href="https://github.com/AbdallaElnagar" target="_blank" rel="noopener noreferrer">
            GitHub profile <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </div>
      <motion.div
        className="sw-showcase-stage"
        style={reduce ? undefined : { y: stageY, scale: stageScale, rotateX: stageRotate, transformPerspective: 1400 }}
        onPointerDown={(e) => { dragX.current = e.clientX; dragged.current = false; }}
        onPointerMove={(e) => {
          if (dragX.current === null) return;
          const dx = e.clientX - dragX.current;
          if (Math.abs(dx) > 60) { go(dx < 0 ? 1 : -1); dragX.current = e.clientX; dragged.current = true; }
        }}
        onPointerUp={() => { dragX.current = null; }}
        onPointerLeave={() => { dragX.current = null; }}
      >
        {projects.map((project, i) => {
          let offset = i - active;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;
          const abs = Math.abs(offset);
          if (abs > 2) return null;
          return (
            <article
              key={project.id}
              className={`sw-showcase-card${offset === 0 ? ' is-active' : ''}`}
              style={{
                transform: `translate(-50%, -50%) translateX(${offset * 104}%) translateZ(${offset === 0 ? 0 : -140}px) rotateY(${offset * -40}deg) scale(${offset === 0 ? 1 : 0.84})`,
                filter: offset === 0 ? 'none' : 'saturate(.75) brightness(.82)',
                zIndex: 10 - abs,
                opacity: abs === 2 ? 0.35 : 1,
              }}
              onClick={() => { if (dragged.current) return; if (offset === 0) onOpen(project); else setActive(i); }}
            >
             <div className="sw-showcase-float" style={{ animationDuration: `${4.6 + abs * 0.9 + (i % 3) * 0.55}s`, animationDelay: `${-i * 0.85}s` }}>
              <div className="sw-showcase-card-top">
                <span>+ {offset === 0 ? 'FEATURED PROJECT' : project.category.toUpperCase()}</span>
                <span className="sw-showcase-open"><ArrowUpRight size={18} /></span>
              </div>
              <div className="sw-showcase-media"><img src={project.image} alt={project.title} loading="lazy" draggable={false} /></div>
              <h3>{project.title}</h3>
              <p>{project.shortDescription}</p>
             </div>
            </article>
          );
        })}
      </motion.div>
    </motion.section>
    </div>
  );
}

/* ---------------- Experience ---------------- */

function fmtDate(d: string | null) {
  if (!d) return 'Present';
  const [y, m] = d.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[Number(m) - 1] ?? ''} ${y}`;
}

const EXP_FRAME_COUNT = 144;
const expFrameUrl = (i: number) => `/videos/exp-frames-blue/f-${String(i + 1).padStart(3, '0')}.webp`;

function Experience() {
  const ref = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const haloRef = useRef<SVGCircleElement>(null);
  const trackRef = useRef<HTMLSpanElement>(null);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  /* Live film, not a slideshow: the blue-world walk (luminous path over dark waves, no city) is a 144-frame sequence drawn
     on canvas every animation frame. Scroll progress is smoothed with
     a time-based lerp and adjacent frames crossfade, so the world
     moves continuously under your finger — no video seeking, no jumps.
     Roles pass by continuously too: each panel's opacity / position is
     a pure function of the same smoothed progress, alternating sides. */
  useEffect(() => {
    const section = ref.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frames: HTMLImageElement[] = new Array(EXP_FRAME_COUNT);
    let loaded = 0;
    let started = false;
    const startLoading = () => {
      if (started) return;
      started = true;
      for (let i = 0; i < EXP_FRAME_COUNT; i++) {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => { loaded++; };
        img.src = expFrameUrl(i);
        frames[i] = img;
      }
    };
    const io = new IntersectionObserver(
      (entries) => { if (entries.some((e) => e.isIntersecting)) startLoading(); },
      { rootMargin: '250% 0px' },
    );
    io.observe(section);

    const nearestLoaded = (idx: number): HTMLImageElement | null => {
      for (let d = 0; d < EXP_FRAME_COUNT; d++) {
        const a = frames[idx - d];
        if (a && a.complete && a.naturalWidth > 0) return a;
        const b = frames[idx + d];
        if (b && b.complete && b.naturalWidth > 0) return b;
      }
      return null;
    };
    const drawCover = (img: HTMLImageElement, alpha: number) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    const path = pathRef.current;
    const pathLen = path ? path.getTotalLength() : 0;
    if (path && pathLen) {
      path.style.strokeDasharray = String(pathLen);
      path.style.strokeDashoffset = String(pathLen);
    }

    let raf = 0;
    let smoothed = -1;
    let last = performance.now();
    let lastActive = -1;
    // Debug/verification hook: sampled by automated checks.
    const debug = { progress: 0, frame: 0, loaded: 0 };
    (window as unknown as { __expFilm?: typeof debug }).__expFilm = debug;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < -window.innerHeight || rect.top > window.innerHeight * 2) return;
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const target = Math.min(1, Math.max(0, -rect.top / travel));
      if (smoothed < 0) smoothed = target;
      // Time-based exponential smoothing: buttery at any refresh rate.
      smoothed += (target - smoothed) * (1 - Math.exp(-dt * 6.5));
      if (Math.abs(target - smoothed) < 0.00005) smoothed = target;

      // --- film frame with crossfade ---
      const frameFloat = smoothed * (EXP_FRAME_COUNT - 1);
      const i0 = Math.floor(frameFloat);
      const frac = frameFloat - i0;
      const base = nearestLoaded(i0);
      if (base) {
        ctx.fillStyle = '#0d0f14';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawCover(base, 1);
        if (frac > 0.02 && i0 + 1 < EXP_FRAME_COUNT) {
          const next = frames[i0 + 1];
          if (next && next.complete && next.naturalWidth > 0 && next !== base) {
            drawCover(next, frac);
          }
        }
      }
      debug.progress = smoothed;
      debug.frame = frameFloat;
      debug.loaded = loaded;

      // --- glowing path + travelling dot ---
      if (path && pathLen) {
        path.style.strokeDashoffset = String(pathLen * (1 - smoothed));
        const pt = path.getPointAtLength(smoothed * pathLen);
        dotRef.current?.setAttribute('cx', String(pt.x));
        dotRef.current?.setAttribute('cy', String(pt.y));
        haloRef.current?.setAttribute('cx', String(pt.x));
        haloRef.current?.setAttribute('cy', String(pt.y));
      }
      if (trackRef.current) trackRef.current.style.transform = `scaleX(${smoothed})`;

      // --- roles pass by continuously, alternating sides ---
      const n = experience.length;
      panelRefs.current.forEach((panel, i) => {
        if (!panel) return;
        const d = smoothed * (n - 1) - i; // 0 = centre stage; first/last fully shown at the ends
        const ad = Math.abs(d);
        const opacity = Math.min(1, Math.max(0, 1.3 - ad * 1.6));
        const side = i % 2 === 1 ? 1 : -1;
        const x = -side * d * 150;
        const y = -d * 80;
        const scale = 1 - Math.min(ad, 1) * 0.045;
        panel.style.opacity = String(opacity);
        panel.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        panel.style.filter = ad > 0.28 ? `blur(${Math.min(5, (ad - 0.28) * 9).toFixed(1)}px)` : '';
        panel.style.visibility = opacity <= 0.01 ? 'hidden' : 'visible';
        panel.style.pointerEvents = ad < 0.35 ? 'auto' : 'none';
        panel.style.zIndex = String(10 - Math.round(ad * 10));
      });

      const nextActive = Math.min(n - 1, Math.max(0, Math.round(smoothed * (n - 1))));
      if (nextActive !== lastActive) {
        lastActive = nextActive;
        setActive(nextActive);
      }
    };
    if (!reduce) raf = requestAnimationFrame(tick);
    else {
      // Reduced motion: one still frame, panels stacked by CSS.
      startLoading();
      const drawStill = () => {
        const img = nearestLoaded(72);
        if (img) drawCover(img, 1);
        else setTimeout(drawStill, 300);
      };
      drawStill();
    }

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [reduce]);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = window.scrollY + el.getBoundingClientRect().top;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (travel * i) / (experience.length - 1), behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="experience"
      ref={ref}
      className={`sw-exp-scroll${reduce ? ' is-reduce' : ''}`}
      style={reduce ? undefined : { height: `calc(100svh + ${experience.length * 75}svh)` }}
    >
      <div className="sw-exp-sticky">
        <img className="sw-exp-video" src="/videos/experience-blue-world-poster.jpg" alt="" aria-hidden="true" />
        <canvas ref={canvasRef} className="sw-exp-video sw-exp-canvas" aria-hidden="true" />
        <div className="sw-exp-shade" aria-hidden="true" />

        {/* Glowing winding path through the world (reference layout):
            experiences sit alternately left / right along it. */}
        <svg className="sw-exp-path" viewBox="0 0 1440 810" preserveAspectRatio="none" aria-hidden="true">
          <path
            className="sw-exp-path-base"
            d="M -60 600 C 90 545, 150 560, 235 548 C 360 530, 430 655, 575 640 C 705 626, 760 500, 900 470 C 1015 445, 1060 530, 1180 560 C 1290 588, 1390 560, 1500 505"
          />
          <path
            ref={pathRef}
            className="sw-exp-path-glow"
            d="M -60 600 C 90 545, 150 560, 235 548 C 360 530, 430 655, 575 640 C 705 626, 760 500, 900 470 C 1015 445, 1060 530, 1180 560 C 1290 588, 1390 560, 1500 505"
          />
          {[
            { x: 235, y: 548 },
            { x: 575, y: 640 },
            { x: 900, y: 470 },
            { x: 1180, y: 560 },
          ].slice(0, experience.length).map((node, i) => (
            <circle
              key={experience[i]?.id ?? i}
              cx={node.x}
              cy={node.y}
              r={i === active ? 9 : 6}
              className={`sw-exp-node${i === active ? ' is-on' : i < active ? ' is-past' : ''}`}
            />
          ))}
          <circle ref={haloRef} cx="0" cy="600" r="18" className="sw-exp-dot-halo" />
          <circle ref={dotRef} cx="0" cy="600" r="7" className="sw-exp-dot" />
        </svg>

        <div className="sw-exp-head">
          <p className="sw-exp-script">My journey</p>
          <h2>Experience<span>.</span></h2>
          <div className="sw-exp-track" aria-hidden="true">
            <span ref={trackRef} className="sw-exp-track-fill" />
            {experience.map((j, i) => (
              <i key={j.id} className={i <= active ? 'is-on' : ''} style={{ left: `${(i / (experience.length - 1)) * 100}%` }} />
            ))}
          </div>
          <p className="sw-exp-count">{String(active + 1).padStart(2, '0')} / {String(experience.length).padStart(2, '0')} — keep scrolling, the film walks with you</p>
        </div>

        <div className="sw-exp-body">
          {experience.map((job, i) => (
            <article
              key={job.id}
              ref={(el) => { panelRefs.current[i] = el; }}
              className={`sw-exp-panel${i % 2 === 1 ? ' side-right' : ''}`}
              aria-hidden={!reduce && i !== active}
            >
              <p className="sw-exp-date">
                {fmtDate(job.startDate)} — <b className={job.current ? 'now' : ''}>{fmtDate(job.endDate)}</b>
                <span>{job.location}</span>
              </p>
              <h3>{job.position}</h3>
              <p className="sw-exp-company">{job.company}</p>
              <p className="sw-exp-desc">{job.description}</p>
              <ul>
                {job.achievements.slice(0, 2).map((a) => <li key={a}>{a}</li>)}
              </ul>
              <div className="sw-chips">
                {job.technologies.slice(0, 6).map((t) => <span className="sw-chip" key={t}>{t}</span>)}
              </div>
            </article>
          ))}

          <nav className="sw-exp-steps" aria-label="Experience steps">
            {experience.map((j, i) => (
              <button
                key={j.id}
                type="button"
                className={i === active ? 'is-on' : i < active ? 'is-past' : ''}
                onClick={() => goTo(i)}
                aria-current={i === active}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
                {j.company}
              </button>
            ))}
          </nav>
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
  const { projects } = usePortfolio();
  const [current, setCurrent] = useState<PortfolioProject | null>(null);
  const [view, setView] = useState(0);
  useEffect(() => { setCurrent(project); setView(0); }, [project]);
  const shown = current ?? project;
  const idx = shown ? Math.max(0, projects.findIndex((p) => p.id === shown.id)) : 0;
  const step = (d: number) => {
    if (!projects.length) return;
    setCurrent(projects[(idx + d + projects.length) % projects.length] ?? null);
    setView(0);
  };
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  });
  const views = shown ? [
    { label: 'Interface', pos: 'center', caption: shown.shortDescription },
    { label: 'Overview', pos: 'top', caption: shown.longDescription.split('.')[0] + '.' },
    { label: 'Details', pos: 'bottom', caption: shown.features?.[0] ?? shown.shortDescription },
  ] : [];
  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          className="sw-open"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={shown.title}
        >
          <motion.div
            className="sw-open-inner"
            key={shown.id}
            initial={{ opacity: 0, y: 40, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            <header className="sw-open-top">
              <button className="sw-open-close" onClick={onClose} autoFocus>
                <X size={17} /> Close
              </button>
              <div className="sw-open-nav">
                <span>{String(idx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
                <button onClick={() => step(-1)} aria-label="Previous project">←</button>
                <button onClick={() => step(1)} aria-label="Next project">→</button>
              </div>
            </header>
            <div className="sw-open-grid">
              <div className="sw-open-gallery">
                <div className="sw-open-tabs">
                  {views.map((v, i) => (
                    <button key={v.label} className={view === i ? 'is-active' : ''} onClick={() => setView(i)}>
                      <img src={shown.image} alt="" style={{ objectPosition: v.pos }} />
                      <span>{v.label}</span>
                    </button>
                  ))}
                </div>
                <motion.figure
                  className="sw-open-main"
                  key={view}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <img src={shown.image} alt={shown.title} style={{ objectPosition: views[view]?.pos }} />
                  {shown.badge && <span className="sw-project-badge">{shown.badge}</span>}
                </motion.figure>
                <p className="sw-open-caption">{views[view]?.caption}</p>
                <div className="sw-open-thumbs">
                  {views.map((v, i) => (
                    <button key={v.label} className={view === i ? 'is-active' : ''} onClick={() => setView(i)}>
                      <img src={shown.image} alt="" style={{ objectPosition: v.pos }} />
                      <span>{v.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="sw-open-body">
                <span className="sw-open-meta">{shown.category}{shown.badge ? ` · ${shown.badge}` : ''}</span>
                <h3>{shown.title}</h3>
                <p className="desc">{shown.longDescription}</p>
                <div className="sw-open-chips">
                  {shown.technologies.map((t) => <span key={t}>{t}</span>)}
                </div>
                {shown.features?.length > 0 && (
                  <>
                    <h4>Key Features</h4>
                    <ul>{shown.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  </>
                )}
                {shown.challenges?.length > 0 && (
                  <>
                    <h4>The Challenge</h4>
                    <ul>{shown.challenges.map((c) => <li key={c}>{c}</li>)}</ul>
                  </>
                )}
                {shown.solutions?.length > 0 && (
                  <>
                    <h4>The Solution</h4>
                    <ul>{shown.solutions.map((x) => <li key={x}>{x}</li>)}</ul>
                  </>
                )}
                <div className="sw-open-links">
                  {shown.liveDemo && (
                    <a href={shown.liveDemo} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={16} /></a>
                  )}
                  {shown.github && (
                    <a href={shown.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} /></a>
                  )}
                  <Link to={`/projects/${shown.id}`} onClick={onClose}>Full Case Study <ArrowUpRight size={16} /></Link>
                </div>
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
  const [introDone, setIntroDone] = useState<boolean>(() => {
    try {
      return Boolean(location.hash) || sessionStorage.getItem('sw-intro-seen') === '1';
    } catch { return Boolean(location.hash); }
  });
  const finishIntro = () => {
    try { sessionStorage.setItem('sw-intro-seen', '1'); } catch { /* private mode */ }
    setIntroDone(true);
  };

  useEffect(() => {
    if (!location.hash) return undefined;
    const t = window.setTimeout(() => scrollToSection(location.hash.replace('#', '')), 120);
    return () => window.clearTimeout(t);
  }, [location.hash]);

  return (
    <>
      <AnimatePresence>{!introDone && <Intro onDone={finishIntro} />}</AnimatePresence>
      {introDone && <ScrollEagle />}
      <Hero started={introDone} />
      <SectionTransition variant="about" />
      <About />
      <SectionTransition variant="skills" />
      <Skills />
      <Projects onOpen={setSelected} />
      <SectionTransition variant="experience" />
      <Experience />
      <SectionTransition variant="contact" />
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
