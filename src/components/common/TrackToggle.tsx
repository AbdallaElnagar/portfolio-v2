import { motion } from 'framer-motion';
import { Code2, ServerCog } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { Track } from '../../lib/supabase';

const options: { value: Track; label: string; icon: any }[] = [
  { value: 'software', label: 'Software', icon: Code2 },
  { value: 'it', label: 'IT / Systems', icon: ServerCog },
];

/**
 * variant="space"    — cyan pill used inside the software hero.
 * variant="terminal" — square green switch used in the IT console header.
 * Switching track swaps the entire identity (layout, theme, sections).
 */
export default function TrackToggle({ variant = 'space' }: { variant?: 'space' | 'terminal' }) {
  const { track, setTrack } = usePortfolio();

  if (variant === 'terminal') {
    return (
      <div
        className="inline-flex items-stretch border border-emerald-500/50 bg-black/70 font-mono"
        role="tablist"
        aria-label="Portfolio track"
      >
        {options.map(({ value, label }) => {
          const active = track === value;
          return (
            <button
              key={value}
              role="tab"
              aria-selected={active}
              onClick={() => setTrack(value)}
              className={`px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] transition-colors sm:px-4 ${
                active
                  ? 'bg-emerald-400 text-black'
                  : 'text-emerald-100/55 hover:bg-emerald-400/10 hover:text-emerald-300'
              }`}
            >
              {value === 'it' ? 'IT' : 'SW'}
              <span className="hidden xl:inline"> · {label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-full border border-cyan-500/30 bg-black/60 backdrop-blur-sm" role="tablist" aria-label="Portfolio track">
      {options.map(({ value, label, icon: Icon }) => {
        const active = track === value;
        return (
          <button key={value} role="tab" aria-selected={active} onClick={() => setTrack(value)}
            className={`relative px-4 py-2 rounded-full text-[11px] font-black font-mono tracking-[0.14em] uppercase transition-colors ${active ? 'text-black' : 'text-cyan-400 hover:text-white'}`}>
            {active && <motion.span layoutId="trackPill" className="absolute inset-0 rounded-full bg-cyan-400" transition={{ type: 'spring', stiffness: 350, damping: 30 }} />}
            <span className="relative z-10 inline-flex items-center gap-1.5"><Icon className="w-3.5 h-3.5" />{label}</span>
          </button>
        );
      })}
    </div>
  );
}
