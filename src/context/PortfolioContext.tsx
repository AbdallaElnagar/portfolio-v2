import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { fetchPortfolio, fallbackProfile, fallbackProjects, fallbackSkills, PortfolioProject, Profile, SkillGroup, Track } from '../lib/supabase';

interface Ctx {
  track: Track; setTrack: (t: Track) => void;
  profile: Profile; projects: PortfolioProject[]; skills: SkillGroup[];
  allProjects: PortfolioProject[]; allSkills: SkillGroup[];
  loading: boolean; source: 'supabase' | 'local'; reload: () => void;
}
const PortfolioCtx = createContext<Ctx | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [track, setTrack] = useState<Track>(() => (localStorage.getItem('portfolio-track') as Track) || 'software');
  const [profile, setProfile] = useState(fallbackProfile);
  const [allProjects, setAllProjects] = useState(fallbackProjects);
  const [allSkills, setAllSkills] = useState(fallbackSkills);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<'supabase' | 'local'>('local');
  const [tick, setTick] = useState(0);

  useEffect(() => { localStorage.setItem('portfolio-track', track); }, [track]);
  useEffect(() => {
    let alive = true;
    fetchPortfolio().then((d) => {
      if (!alive) return;
      setProfile(d.profile); setAllProjects(d.projects); setAllSkills(d.skills); setSource(d.source); setLoading(false);
    });
    return () => { alive = false; };
  }, [tick]);

  const value = useMemo<Ctx>(() => ({
    track, setTrack, profile, loading, source, allProjects, allSkills,
    projects: allProjects.filter((p) => p.track === track),
    skills: allSkills.filter((s) => s.track === track),
    reload: () => setTick((t) => t + 1),
  }), [track, profile, allProjects, allSkills, loading, source]);

  return <PortfolioCtx.Provider value={value}>{children}</PortfolioCtx.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioCtx);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
