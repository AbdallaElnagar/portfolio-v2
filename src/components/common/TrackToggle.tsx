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
 * variant="cinematic" — glass pill switch used in the IT floating nav.
 * Switching track swaps the entire identity (layout, theme, sections).
 */
export default function TrackToggle({ variant = 'space' }: { variant?: 'space' | 'cinematic' | 'compact' }) {
  const { track, setTrack } = usePortfolio();

  if (variant === 'cinematic' || variant === 'compact') {
    return (
      <div
        className="inline-flex items-center gap-1 rounded-full border border-cyan-300/25 bg-white/[0.05] p-1 backdrop-blur"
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
              className={`relative rounded-full px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.12em] transition-colors sm:px-4 ${
                active ? 'text-[#02101f]' : 'text-sky-100/60 hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={variant === 'compact' ? 'swTrackPill' : 'itTrackPill'}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-300 to-blue-500"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">
                {value === 'it' ? 'IT' : 'SW'}
                <span className="hidden xl:inline"> · {label}</span>
              </span>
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
