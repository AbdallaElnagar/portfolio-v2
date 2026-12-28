import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import TrackToggle from '../common/TrackToggle';
import { CursorRing } from './ItFx';
import { usePortfolio } from '../../context/PortfolioContext';

/**
 * IT identity: cinematic deep-navy stage, cyan/blue radial glow,
 * floating glass pill nav, giant typography. Shares nothing visually
 * with the software (space) theme beyond the AE letters.
 */

const NAV = [
  { name: 'Home', section: 'home' },
  { name: 'About', section: 'about' },
  { name: 'Stack', section: 'skills' },
  { name: 'Work', section: 'projects' },
  { name: 'Ops', section: 'experience' },
  { name: 'Contact', section: 'contact' },
];

function useGoSection() {
  const location = useLocation();
  const navigate = useNavigate();
  return (e: React.MouseEvent, section: string) => {
    e.preventDefault();
    const scroll = () =>
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    if (location.pathname === '/') scroll();
    else {
      navigate(`/#${section}`);
      setTimeout(scroll, 250);
    }
  };
}

function ItHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const go = useGoSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border py-2 pl-5 pr-2 backdrop-blur-2xl transition-all duration-500 ${
          scrolled
            ? 'border-cyan-300/25 bg-[#04101f]/80 shadow-[0_18px_50px_rgba(2,6,23,0.7)]'
            : 'border-white/10 bg-white/[0.04]'
        }`}
      >
        <Link
          to="/"
          onClick={(e) => { setOpen(false); go(e, 'home'); }}
          className="text-2xl font-black tracking-tighter text-white"
          aria-label="Home"
        >
          A<span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">E</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="IT sections">
          {NAV.map((item) => (
            <a
              key={item.section}
              href={`/#${item.section}`}
              onClick={(e) => go(e, item.section)}
              className="rounded-full px-4 py-2 text-[13px] font-semibold text-sky-100/70 transition-colors hover:bg-cyan-300/10 hover:text-white"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <TrackToggle variant="cinematic" />
          <button
            className="rounded-full border border-cyan-300/30 p-2.5 text-cyan-200 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-3 max-w-6xl overflow-hidden rounded-3xl border border-cyan-300/20 bg-[#04101f]/90 p-2 backdrop-blur-2xl lg:hidden"
            aria-label="IT sections mobile"
          >
            {NAV.map((item, i) => (
              <motion.a
                key={item.section}
                href={`/#${item.section}`}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={(e) => { setOpen(false); go(e, item.section); }}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold text-sky-100/85 hover:bg-cyan-300/10"
              >
                {item.name}
                <ArrowUpRight className="h-4 w-4 text-cyan-300" />
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function ItFooter() {
  const { profile, setTrack } = usePortfolio();
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 overflow-hidden border-t border-cyan-300/10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-10 pt-16 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-3xl font-black tracking-tighter text-white">
            A<span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">E</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-sky-100/55">
            {profile.itRole} — {profile.location}
            <br />
            Identity · Endpoints · Network · Backup
          </p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-cyan-300">Contact</p>
          <a className="block text-sky-100/75 transition-colors hover:text-cyan-200" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          {profile.phone && (
            <a className="block text-sky-100/75 transition-colors hover:text-cyan-200" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              {profile.phone}
            </a>
          )}
          <a className="block text-sky-100/75 transition-colors hover:text-cyan-200" href={profile.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
        <div className="space-y-4 md:text-right">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-cyan-300">Other side</p>
          <button
            onClick={() => setTrack('software')}
            className="rounded-full border border-cyan-300/40 px-5 py-2.5 text-sm font-bold text-cyan-200 transition-all hover:bg-cyan-300 hover:text-[#02101f]"
          >
            Switch to Software
          </button>
          <p className="text-xs text-sky-100/40">© {year} {profile.name}</p>
        </div>
      </div>
      <div
        aria-hidden
        className="it-outline-text pointer-events-none select-none text-center text-[26vw] font-black leading-[0.72] tracking-tighter"
      >
        AE
      </div>
    </footer>
  );
}

export default function ItLayout() {
  const { scrollY } = useScroll();
  const glowY = useTransform(scrollY, [0, 1200], [0, 220]);
  const glowY2 = useTransform(scrollY, [0, 1200], [0, -160]);

  return (
    <div className="it-theme relative flex min-h-screen flex-col overflow-x-clip bg-[#020617] text-sky-50">
      {/* cinematic backdrop: navy depth + cyan/blue radial glows, parallax drift */}
      <div className="pointer-events-none fixed inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_50%_-10%,rgba(37,99,235,0.28),transparent_60%),linear-gradient(180deg,#020617_0%,#030b1d_45%,#020617_100%)]" />
        <motion.div
          style={{ y: glowY }}
          className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-cyan-400/15 blur-[140px]"
        />
        <motion.div
          style={{ y: glowY2 }}
          className="absolute right-[-180px] top-[55%] h-[480px] w-[480px] rounded-full bg-blue-600/20 blur-[130px]"
        />
        <div className="absolute bottom-[-220px] left-[-160px] h-[420px] w-[420px] rounded-full bg-sky-500/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_52%,rgba(1,4,14,0.75)_100%)]" />
      </div>
      <CursorRing />
      <ItHeader />
      <main className="relative z-10 flex-1 pt-28">
        <Outlet />
      </main>
      <ItFooter />
    </div>
  );
}
