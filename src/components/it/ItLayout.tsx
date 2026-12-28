import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import TrackToggle from '../common/TrackToggle';
import { usePortfolio } from '../../context/PortfolioContext';

/**
 * IT identity: an operations console.
 * Square corners, hairline green borders, amber warnings, mono type everywhere.
 * Deliberately shares nothing visually with the software (space/cyan) theme.
 */

const NAV = [
  { n: '01', name: 'HOME', section: 'home' },
  { n: '02', name: 'PROFILE', section: 'about' },
  { n: '03', name: 'STACK', section: 'skills' },
  { n: '04', name: 'CASES', section: 'projects' },
  { n: '05', name: 'OPS', section: 'experience' },
  { n: '06', name: 'CONTACT', section: 'contact' },
];

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now.toLocaleTimeString('en-GB', { hour12: false });
}

function ItHeader() {
  const [open, setOpen] = useState(false);
  const clock = useClock();
  const location = useLocation();
  const navigate = useNavigate();

  const go = (e: React.MouseEvent, section: string) => {
    e.preventDefault();
    setOpen(false);
    const scroll = () =>
      document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    if (location.pathname === '/') scroll();
    else {
      navigate(`/#${section}`);
      setTimeout(scroll, 250);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 font-mono">
      {/* status strip */}
      <div className="flex items-center justify-between gap-4 border-b border-emerald-500/20 bg-[#030604] px-4 py-1 text-[10px] tracking-[0.18em] text-emerald-500/80 sm:px-6">
        <span className="flex items-center gap-2">
          <span className="inline-block h-1.5 w-1.5 animate-pulse bg-emerald-400" />
          SYS.ONLINE
        </span>
        <span className="hidden sm:block">NODE: CAIRO-EG</span>
        <span className="text-amber-400/90">{clock} LOCAL</span>
      </div>

      <div className="border-b border-emerald-500/30 bg-[#050807]/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            to="/"
            onClick={(e) => go(e, 'home')}
            className="text-2xl font-black tracking-tight text-emerald-400"
            aria-label="Home"
          >
            AE<span className="it-cursor text-amber-400">_</span>
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="IT sections">
            {NAV.map((item) => (
              <a
                key={item.section}
                href={`/#${item.section}`}
                onClick={(e) => go(e, item.section)}
                className="border-l border-emerald-500/15 px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-emerald-100/70 transition-colors first:border-l-0 hover:bg-emerald-400/10 hover:text-emerald-300"
              >
                <span className="mr-1.5 text-amber-400/80">[{item.n}]</span>
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <TrackToggle variant="terminal" />
            <button
              className="border border-emerald-500/40 p-2 text-emerald-300 lg:hidden"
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
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-emerald-500/20 lg:hidden"
              aria-label="IT sections mobile"
            >
              {NAV.map((item) => (
                <a
                  key={item.section}
                  href={`/#${item.section}`}
                  onClick={(e) => go(e, item.section)}
                  className="block border-b border-emerald-500/10 px-6 py-3 text-xs font-bold tracking-[0.16em] text-emerald-100/80 hover:bg-emerald-400/10"
                >
                  <span className="mr-2 text-amber-400/80">[{item.n}]</span>
                  {item.name}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

function ItFooter() {
  const { profile, setTrack } = usePortfolio();
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-emerald-500/30 bg-[#030604] font-mono">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-xs sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-black text-emerald-400">
            AE<span className="text-amber-400">_</span>
          </p>
          <p className="mt-2 leading-relaxed text-emerald-100/50">
            {profile.itRole} — {profile.location}
            <br />
            Identity · Endpoints · Network · Backup
          </p>
        </div>
        <div className="space-y-2">
          <p className="tracking-[0.2em] text-amber-400/90">// CONTACT</p>
          <a className="block text-emerald-100/70 hover:text-emerald-300" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          {profile.phone && (
            <a className="block text-emerald-100/70 hover:text-emerald-300" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              {profile.phone}
            </a>
          )}
          <a className="block text-emerald-100/70 hover:text-emerald-300" href={profile.social.linkedin} target="_blank" rel="noreferrer">
            linkedin.com/in/…
          </a>
        </div>
        <div className="space-y-3 md:text-right">
          <p className="tracking-[0.2em] text-amber-400/90">// SWITCH MODE</p>
          <button
            onClick={() => setTrack('software')}
            className="border border-emerald-500/40 px-4 py-2 font-bold tracking-[0.14em] text-emerald-300 transition-colors hover:bg-emerald-400 hover:text-black"
          >
            &gt; EXIT TO SOFTWARE
          </button>
          <p className="text-emerald-100/40">© {year} {profile.name}. All systems nominal.</p>
        </div>
      </div>
    </footer>
  );
}

export default function ItLayout() {
  return (
    <div className="it-theme relative flex min-h-screen flex-col overflow-x-hidden bg-[#050807] font-mono text-emerald-50">
      {/* console backdrop: grid + scanlines + vignette (no stars, no planet) */}
      <div className="it-grid-bg pointer-events-none fixed inset-0" aria-hidden />
      <div className="it-scanlines pointer-events-none fixed inset-0" aria-hidden />
      <div
        className="pointer-events-none fixed inset-0"
        aria-hidden
        style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)' }}
      />
      <ItHeader />
      <main className="relative z-10 flex-1 pt-[104px]">
        <Outlet />
      </main>
      <ItFooter />
    </div>
  );
}
