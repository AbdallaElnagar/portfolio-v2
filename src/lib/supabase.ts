import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { personalInfo as localProfile, projects as localProjects, skills as localSkills } from '../data/portfolioData';
import { itProjects } from '../data/itProjects';

export type Track = 'software' | 'it';

export interface PortfolioProject {
  id: string; track: Track; title: string; shortDescription: string; longDescription: string;
  image: string; images: string[]; technologies: string[]; category: string; featured: boolean;
  liveDemo: string; github: string; frontendRepo: string | null; backendRepo: string | null;
  features: string[]; badge: string | null; challenges: string[]; solutions: string[];
  published?: boolean; sortOrder?: number;
}
export interface SkillGroup { id?: string; track: Track; category: string; skills: string[]; sortOrder?: number }
export interface Profile {
  name: string; role: string; itRole: string; location: string; tagline: string; bio: string;
  email: string; phone: string; resume: string;
  social: { github: string; linkedin: string; twitter: string; portfolio: string };
}

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const isSupabaseConfigured = Boolean(url && anonKey);
export const supabase: SupabaseClient | null = isSupabaseConfigured ? createClient(url!, anonKey!) : null;

// IT fallback (shown until Supabase is connected / seeded)
export const itSkillGroups: SkillGroup[] = [
  { track: 'it', category: 'System Administration', skills: ['Windows Server', 'Active Directory', 'Group Policy (GPO)', 'DNS', 'DHCP', 'Linux Administration', 'Veeam Backup'] },
  { track: 'it', category: 'Microsoft 365', skills: ['Microsoft 365 Admin', 'Entra ID', 'Exchange Online', 'Teams', 'SharePoint', 'Intune', 'MFA'] },
  { track: 'it', category: 'Networking', skills: ['VLANs', 'VPN', 'CCNA', 'CCTV Systems', 'Network Troubleshooting'] },
  { track: 'it', category: 'Security', skills: ['SOC Fundamentals', 'Access Control', 'Least Privilege', 'SOC'] },
];

export const fallbackProfile: Profile = {
  ...localProfile, itRole: 'System Administrator',
};
export const fallbackProjects: PortfolioProject[] = [
  ...(localProjects as any[]).map((p) => ({ ...p, track: 'software' as Track })),
  ...itProjects,
];
export const fallbackSkills: SkillGroup[] = [
  ...(localSkills as any[]).map((s) => ({ ...s, track: 'software' as Track })),
  ...itSkillGroups,
];

const rowToProject = (r: any): PortfolioProject => ({
  id: r.id, track: r.track, title: r.title, shortDescription: r.short_description ?? '',
  longDescription: r.long_description ?? '', image: r.image ?? '', images: r.images ?? [],
  technologies: r.technologies ?? [], category: r.category ?? '', featured: !!r.featured,
  liveDemo: r.live_demo ?? '', github: r.github ?? '', frontendRepo: r.frontend_repo ?? null,
  backendRepo: r.backend_repo ?? null, features: r.features ?? [], badge: r.badge ?? null,
  challenges: r.challenges ?? [], solutions: r.solutions ?? [], published: r.published, sortOrder: r.sort_order,
});
export const projectToRow = (p: Partial<PortfolioProject>) => ({
  track: p.track, title: p.title, short_description: p.shortDescription, long_description: p.longDescription,
  image: p.image, images: p.images, technologies: p.technologies, category: p.category, featured: p.featured,
  live_demo: p.liveDemo || null, github: p.github || null, frontend_repo: p.frontendRepo || null,
  backend_repo: p.backendRepo || null, features: p.features, badge: p.badge || null,
  challenges: p.challenges, solutions: p.solutions, published: p.published ?? true, sort_order: p.sortOrder ?? 0,
  updated_at: new Date().toISOString(),
});

export async function fetchPortfolio(): Promise<{ profile: Profile; projects: PortfolioProject[]; skills: SkillGroup[]; source: 'supabase' | 'local' }> {
  if (!supabase) return { profile: fallbackProfile, projects: fallbackProjects, skills: fallbackSkills, source: 'local' };
  try {
    const [pr, pj, sk] = await Promise.all([
      supabase.from('profile').select('*').eq('id', 1).maybeSingle(),
      supabase.from('projects').select('*').order('sort_order'),
      supabase.from('skills').select('*').order('sort_order'),
    ]);
    if (pr.error || pj.error || sk.error) throw pr.error || pj.error || sk.error;
    const profile: Profile = pr.data ? {
      name: pr.data.name, role: pr.data.role, itRole: pr.data.it_role, location: pr.data.location,
      tagline: pr.data.tagline, bio: pr.data.bio, email: pr.data.email, phone: pr.data.phone,
      resume: pr.data.resume,
      social: { github: pr.data.github, linkedin: pr.data.linkedin, twitter: pr.data.twitter, portfolio: fallbackProfile.social.portfolio },
    } : fallbackProfile;
    const dbProjects = pj.data?.length ? pj.data.map(rowToProject) : [];
    // Until the IT seed (0002_it_projects.sql / admin import) is in Supabase,
    // show the local IT case files so the IT section is never empty.
    const projects = !dbProjects.length
      ? fallbackProjects
      : dbProjects.some((p) => p.track === 'it')
        ? dbProjects
        : [...dbProjects, ...itProjects];
    return {
      profile,
      projects,
      skills: sk.data?.length ? sk.data.map((r: any) => ({ id: r.id, track: r.track, category: r.category, skills: r.skills ?? [], sortOrder: r.sort_order })) : fallbackSkills,
      source: 'supabase',
    };
  } catch {
    return { profile: fallbackProfile, projects: fallbackProjects, skills: fallbackSkills, source: 'local' };
  }
}
