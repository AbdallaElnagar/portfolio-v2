import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { supabase, isSupabaseConfigured, projectToRow, fallbackProjects, fallbackSkills, fallbackProfile, Track } from '../lib/supabase';
import { usePortfolio } from '../context/PortfolioContext';
import './admin.css';

const input = 'ae-input';
const label = 'ae-label';
const btn = 'ae-btn';
const ghost = 'ae-ghost';
const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean);
const csv = (s: string) => s.split(',').map((x) => x.trim()).filter(Boolean);

type Tab = 'projects' | 'skills' | 'profile';

function Field({ k, name, area, editing, setEditing }: any) {
  return (
    <div className="ae-field"><label className={label}>{name}</label>
      {area
        ? <textarea className={input} rows={4} value={editing[k] ?? ''} onChange={(e) => setEditing({ ...editing, [k]: e.target.value })} />
        : <input className={input} value={editing[k] ?? ''} onChange={(e) => setEditing({ ...editing, [k]: e.target.value })} />}
    </div>
  );
}
export default function AdminPage() {
  const { reload } = usePortfolio();
  const [user, setUser] = useState<any>(null);
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [tab, setTab] = useState<Tab>('projects');
  const [track, setTrack] = useState<Track>('software');
  const [projects, setProjects] = useState<any[]>([]); const [skills, setSkills] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [editing, setEditing] = useState<any>(null); // project or skill form object
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  const load = async () => {
    if (!supabase) return;
    const [pj, sk, pr] = await Promise.all([
      supabase.from('projects').select('*').order('sort_order'),
      supabase.from('skills').select('*').order('sort_order'),
      supabase.from('profile').select('*').eq('id', 1).maybeSingle(),
    ]);
    if (pj.error || sk.error || pr.error) toast.error((pj.error || sk.error || pr.error)!.message);
    setProjects(pj.data ?? []); setSkills(sk.data ?? []); setProfile(pr.data ?? { id: 1 });
  };
  useEffect(() => { if (user) load(); }, [user]);

  if (!isSupabaseConfigured) return (
    <div className="ae-admin ae-login"><div className="ae-login-card">
      <img src="/logo.png" alt="AE" /><h1>Admin setup</h1>
      <p>Supabase is not configured yet. Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your environment, then redeploy.</p>
    </div></div>
  );

  const login = async (e: any) => {
    e.preventDefault(); setBusy(true);
    const { error } = await supabase!.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) toast.error(error.message); else toast.success('Welcome back');
  };

  if (!user) return (
    <div className="ae-admin ae-login">
      <div className="ae-login-card">
        <img src="/logo.png" alt="AE" />
        <h1>Welcome back</h1>
        <p>Sign in to manage your portfolio — projects, skills and profile.</p>
        <form onSubmit={login}>
          <div className="ae-field"><label className={label}>Email</label>
          <input className={input} type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <div className="ae-field"><label className={label}>Password</label>
          <input className={input} type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
          <button className={btn} disabled={busy}>{busy ? 'Signing in…' : 'Sign in to dashboard'}</button>
        </form>
      </div>
    </div>
  );

  const seed = async () => {
    if (!confirm('Import the current local portfolio data into Supabase?')) return;
    setBusy(true);
    // Insert only missing projects (by track + title) so re-importing never duplicates.
    const existing = await supabase!.from('projects').select('track,title');
    const have = new Set((existing.data ?? []).map((r: any) => `${r.track}:${r.title}`));
    const missing = fallbackProjects.filter((x) => !have.has(`${x.track}:${x.title}`));
    const p = missing.length
      ? await supabase!.from('projects').insert(missing.map((x, i) => projectToRow({ ...x, sortOrder: x.track === 'it' ? 100 + i : i })))
      : { error: null };
    const s = await supabase!.from('skills').upsert(fallbackSkills.map((x, i) => ({ track: x.track, category: x.category, skills: x.skills, sort_order: i })), { onConflict: 'track,category' });
    const pr = await supabase!.from('profile').upsert({ id: 1, name: fallbackProfile.name, role: fallbackProfile.role, it_role: fallbackProfile.itRole, location: fallbackProfile.location, tagline: fallbackProfile.tagline, bio: fallbackProfile.bio, email: fallbackProfile.email, phone: fallbackProfile.phone, github: fallbackProfile.social.github, linkedin: fallbackProfile.social.linkedin, twitter: fallbackProfile.social.twitter, resume: fallbackProfile.resume });
    setBusy(false);
    const err = p.error || s.error || pr.error;
    if (err) toast.error(err.message); else { toast.success('Local data imported'); load(); reload(); }
  };

  const saveProject = async (e: any) => {
    e.preventDefault(); setBusy(true);
    const row = projectToRow({
      track: editing.track, title: editing.title, shortDescription: editing.short_description,
      longDescription: editing.long_description, image: editing.image, images: lines(editing.imagesText),
      technologies: csv(editing.techText), category: editing.category, featured: editing.featured,
      liveDemo: editing.live_demo, github: editing.github, frontendRepo: editing.frontend_repo,
      backendRepo: editing.backend_repo, features: lines(editing.featuresText), badge: editing.badge,
      challenges: lines(editing.challengesText), solutions: lines(editing.solutionsText),
      published: editing.published, sortOrder: Number(editing.sort_order) || 0,
    });
    const q = editing.id ? supabase!.from('projects').update(row).eq('id', editing.id) : supabase!.from('projects').insert(row);
    const { error } = await q; setBusy(false);
    if (error) toast.error(error.message); else { toast.success('Project saved'); setEditing(null); load(); reload(); }
  };

  const saveSkill = async (e: any) => {
    e.preventDefault(); setBusy(true);
    const row = { track: editing.track, category: editing.category, skills: csv(editing.skillsText), sort_order: Number(editing.sort_order) || 0, updated_at: new Date().toISOString() };
    const q = editing.id ? supabase!.from('skills').update(row).eq('id', editing.id) : supabase!.from('skills').insert(row);
    const { error } = await q; setBusy(false);
    if (error) toast.error(error.message); else { toast.success('Skills saved'); setEditing(null); load(); reload(); }
  };

  const remove = async (table: string, id: string) => {
    if (!confirm('Delete permanently?')) return;
    const { error } = await supabase!.from(table).delete().eq('id', id);
    if (error) toast.error(error.message); else { toast.success('Deleted'); load(); reload(); }
  };

  const saveProfile = async (e: any) => {
    e.preventDefault(); setBusy(true);
    const { error } = await supabase!.from('profile').upsert({ ...profile, id: 1, updated_at: new Date().toISOString() });
    setBusy(false);
    if (error) toast.error(error.message); else { toast.success('Profile saved'); reload(); }
  };


  const q = query.trim().toLowerCase();
  const trackProjects = projects.filter((p) => p.track === track);
  const trackSkills = skills.filter((s) => s.track === track);
  const shownProjects = trackProjects.filter((p) => !q || `${p.title} ${p.category} ${(p.technologies ?? []).join(' ')}`.toLowerCase().includes(q));
  const shownSkills = trackSkills.filter((s) => !q || `${s.category} ${(s.skills ?? []).join(' ')}`.toLowerCase().includes(q));
  const titles: Record<Tab, string> = { projects: 'Projects', skills: 'Skills', profile: 'Profile' };
  const trackLabel = track === 'software' ? 'Software' : 'IT / Systems';
  const switchTrack = (next: Track) => { setTrack(next); setEditing(null); setQuery(''); };

  return (
    <div className="ae-admin">
      <div className="ae-shell">
        <aside className="ae-side">
          <div className="ae-brand"><img src="/logo.png" alt="AE" /><div><b>Abdalla Elnagar</b><span>ADMIN DASHBOARD</span></div></div>
          <div className="ae-track-switch" role="tablist" aria-label="Portfolio section">
            <button role="tab" aria-selected={track === 'software'} className={track === 'software' ? 'on' : ''} onClick={() => switchTrack('software')}>
              <b>SW</b><span>Software</span><em>{projects.filter((p) => p.track === 'software').length} projects</em>
            </button>
            <button role="tab" aria-selected={track === 'it'} className={track === 'it' ? 'on' : ''} onClick={() => switchTrack('it')}>
              <b>IT</b><span>IT / Systems</span><em>{projects.filter((p) => p.track === 'it').length} projects</em>
            </button>
          </div>
          <div className="ae-nav-label">{trackLabel} section</div>
          <nav className="ae-nav">
            {(['projects', 'skills', 'profile'] as Tab[]).map((t) => (
              <button key={t} className={tab === t ? 'on' : ''} onClick={() => { setTab(t); setEditing(null); setQuery(''); }}>
                {titles[t]}<em>{t === 'projects' ? trackProjects.length : t === 'skills' ? trackSkills.length : track === 'software' ? 'SW' : 'IT'}</em>
              </button>
            ))}
          </nav>
          <div className="ae-side-foot">
            <span>{user?.email}</span>
            <span>Build · Solve · Scale</span>
          </div>
        </aside>

        <main className="ae-main">
          <div className="ae-top">
            <div>
              <div className="ae-eyebrow">{trackLabel} · Portfolio control</div>
              <h1>{track === 'software' ? 'Software' : 'IT'} {titles[tab]}<i>.</i></h1>
              <p className="ae-sub">{tab === 'projects' ? `Only ${trackLabel} projects are shown here. New projects are created in this section.` : tab === 'skills' ? `Only ${trackLabel} skill groups are shown here.` : `Edit the ${trackLabel} profile fields. Name and contact details are shared across both sections.`}</p>
            </div>
            <div className="ae-actions">
              <button className={ghost} onClick={seed} disabled={busy}>Import local data</button>
              <a className={ghost} href="/">View site ↗</a>
              <button className={`${ghost} ae-danger`} onClick={() => supabase!.auth.signOut()}>Sign out</button>
            </div>
          </div>

          <div className="ae-stats">
            <div className="ae-stat"><b>{trackProjects.length}</b><span>{trackLabel} projects</span></div>
            <div className="ae-stat"><b>{trackProjects.filter((p) => p.published).length}</b><span>Published</span></div>
            <div className="ae-stat"><b>{trackSkills.length}</b><span>{trackLabel} skill groups</span></div>
            <div className="ae-stat"><b>{track === 'software' ? 'SW' : 'IT'}</b><span>Active section</span></div>
          </div>

          {tab === 'projects' && !editing && (
            <section className="ae-panel">
              <div className="ae-panel-head">
                <h2>{trackLabel} projects</h2>
                <input className="ae-search" placeholder={`Search ${trackLabel} projects…`} value={query} onChange={(e) => setQuery(e.target.value)} />
                <button className={btn} onClick={() => setEditing({ track, title: '', category: 'Full Stack', featured: false, published: true, sort_order: trackProjects.length, imagesText: '', techText: '', featuresText: '', challengesText: '', solutionsText: '' })}>+ New {trackLabel} project</button>
              </div>
              {shownProjects.length ? (
                <div className="ae-grid">
                  {shownProjects.map((p) => (
                    <article key={p.id} className="ae-card">
                      {p.image && <img src={p.image} alt="" loading="lazy" />}
                      <div className="ae-card-body">
                        <span className={`ae-badge${p.published ? '' : ' draft'}`}>{p.published ? 'Published' : 'Draft'}{p.featured ? ' · Featured' : ''}</span>
                        <h3>{p.title}</h3>
                        <div className="ae-meta">{trackLabel} · {p.category}</div>
                        {p.short_description && <p className="ae-desc">{p.short_description}</p>}
                        {!!(p.technologies ?? []).length && <div className="ae-tags">{p.technologies.slice(0, 5).map((t: string) => <span key={t}>{t}</span>)}</div>}
                        <div className="ae-card-foot">
                          <button className={btn} onClick={() => setEditing({ ...p, imagesText: (p.images ?? []).join('\n'), techText: (p.technologies ?? []).join(', '), featuresText: (p.features ?? []).join('\n'), challengesText: (p.challenges ?? []).join('\n'), solutionsText: (p.solutions ?? []).join('\n') })}>Edit</button>
                          <button className={`${ghost} ae-danger`} onClick={() => remove('projects', p.id)}>Delete</button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : <div className="ae-empty">{trackProjects.length ? 'No projects match your search.' : `No ${trackLabel} projects yet — add your first one in this section.`}</div>}
            </section>
          )}

          {tab === 'projects' && editing && (
            <section className="ae-panel">
              <div className="ae-panel-head"><h2>{editing.id ? 'Edit' : 'New'} {editing.track === 'it' ? 'IT / Systems' : 'Software'} project</h2></div>
              <form onSubmit={saveProject} className="ae-form">
                <div className="ae-section-title">Basics</div>
                <div className="ae-field"><label className={label}>Section</label><div className="ae-track-lock">{editing.track === 'it' ? 'IT / Systems' : 'Software'}</div></div><Field editing={editing} setEditing={setEditing} k="title" name="Title" /><Field editing={editing} setEditing={setEditing} k="category" name="Category" /><Field editing={editing} setEditing={setEditing} k="badge" name="Badge (optional)" />
                <Field editing={editing} setEditing={setEditing} k="image" name="Cover image URL / path" /><Field editing={editing} setEditing={setEditing} k="sort_order" name="Sort order" />
                <div className="ae-field wide"><Field editing={editing} setEditing={setEditing} k="short_description" name="Short description" area /></div>
                <div className="ae-field wide"><Field editing={editing} setEditing={setEditing} k="long_description" name="Long description" area /></div>
                <div className="ae-section-title">Links</div>
                <Field editing={editing} setEditing={setEditing} k="live_demo" name="Live demo URL" /><Field editing={editing} setEditing={setEditing} k="github" name="GitHub URL" />
                <Field editing={editing} setEditing={setEditing} k="frontend_repo" name="Frontend repo" /><Field editing={editing} setEditing={setEditing} k="backend_repo" name="Backend repo" />
                <div className="ae-section-title">Details</div>
                <div className="ae-field wide"><Field editing={editing} setEditing={setEditing} k="techText" name="Technologies (comma separated)" /></div>
                <Field editing={editing} setEditing={setEditing} k="imagesText" name="Gallery images (one per line)" area /><Field editing={editing} setEditing={setEditing} k="featuresText" name="Features (one per line)" area />
                <Field editing={editing} setEditing={setEditing} k="challengesText" name="Challenges (one per line)" area /><Field editing={editing} setEditing={setEditing} k="solutionsText" name="Solutions (one per line)" area />
                <label className="ae-check"><input type="checkbox" checked={!!editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} /> Featured project</label>
                <label className="ae-check"><input type="checkbox" checked={!!editing.published} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} /> Published on site</label>
                <div className="ae-form-foot"><button className={btn} disabled={busy}>{busy ? 'Saving…' : 'Save project'}</button>
                  <button type="button" className={ghost} onClick={() => setEditing(null)}>Cancel</button></div>
              </form>
            </section>
          )}

          {tab === 'skills' && !editing && (
            <section className="ae-panel">
              <div className="ae-panel-head">
                <h2>{trackLabel} skill groups</h2>
                <input className="ae-search" placeholder={`Search ${trackLabel} skills…`} value={query} onChange={(e) => setQuery(e.target.value)} />
                <button className={btn} onClick={() => setEditing({ track, category: '', skillsText: '', sort_order: trackSkills.length })}>+ New {trackLabel} skill group</button>
              </div>
              {shownSkills.length ? (
                <div className="ae-grid">
                  {shownSkills.map((s) => (
                    <article key={s.id} className="ae-card"><div className="ae-card-body">
                      <div className="ae-meta">{trackLabel}</div>
                      <h3>{s.category}</h3>
                      <div className="ae-tags">{(s.skills ?? []).map((t: string) => <span key={t}>{t}</span>)}</div>
                      <div className="ae-card-foot">
                        <button className={btn} onClick={() => setEditing({ ...s, skillsText: (s.skills ?? []).join(', ') })}>Edit</button>
                        <button className={`${ghost} ae-danger`} onClick={() => remove('skills', s.id)}>Delete</button>
                      </div>
                    </div></article>
                  ))}
                </div>
              ) : <div className="ae-empty">{trackSkills.length ? 'No skill groups match your search.' : `No ${trackLabel} skill groups yet — add your first one.`}</div>}
            </section>
          )}

          {tab === 'skills' && editing && (
            <section className="ae-panel">
              <div className="ae-panel-head"><h2>{editing.id ? 'Edit' : 'New'} {editing.track === 'it' ? 'IT / Systems' : 'Software'} skill group</h2></div>
              <form onSubmit={saveSkill} className="ae-form">
                <div className="ae-field"><label className={label}>Section</label><div className="ae-track-lock">{editing.track === 'it' ? 'IT / Systems' : 'Software'}</div></div><Field editing={editing} setEditing={setEditing} k="category" name="Category" /><Field editing={editing} setEditing={setEditing} k="sort_order" name="Sort order" />
                <div className="ae-field wide"><Field editing={editing} setEditing={setEditing} k="skillsText" name="Skills (comma separated)" area /></div>
                <div className="ae-form-foot"><button className={btn} disabled={busy}>{busy ? 'Saving…' : 'Save skills'}</button>
                  <button type="button" className={ghost} onClick={() => setEditing(null)}>Cancel</button></div>
              </form>
            </section>
          )}

          {tab === 'profile' && profile && (
            <section className="ae-panel">
              <div className="ae-panel-head"><h2>{trackLabel} profile</h2><span className="ae-track-pill">{track === 'software' ? 'SW' : 'IT'}</span></div>
              <form onSubmit={saveProfile} className="ae-form">
                <div className="ae-section-title">{trackLabel} identity</div>
                {(track === 'software'
                  ? ([['name', 'Name (shared)'], ['role', 'Software role'], ['location', 'Location (shared)']] as const)
                  : ([['name', 'Name (shared)'], ['it_role', 'IT role'], ['location', 'Location (shared)']] as const)
                ).map(([k, name]) => (
                  <div key={k} className="ae-field"><label className={label}>{name}</label>
                    <input className={input} value={profile[k] ?? ''} onChange={(e) => setProfile({ ...profile, [k]: e.target.value })} /></div>
                ))}
                {track === 'software' && (<>
                  <div className="ae-field wide"><label className={label}>Software tagline</label>
                    <textarea className={input} rows={2} value={profile.tagline ?? ''} onChange={(e) => setProfile({ ...profile, tagline: e.target.value })} /></div>
                  <div className="ae-field wide"><label className={label}>Software bio</label>
                    <textarea className={input} rows={5} value={profile.bio ?? ''} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} /></div>
                </>)}
                <div className="ae-section-title">Shared contact & links</div>
                {([['email', 'Email'], ['phone', 'Phone'], ['github', 'GitHub'], ['linkedin', 'LinkedIn'], ['twitter', 'Twitter / X'], ['resume', 'Resume path']] as const).map(([k, name]) => (
                  <div key={k} className="ae-field"><label className={label}>{name}</label>
                    <input className={input} value={profile[k] ?? ''} onChange={(e) => setProfile({ ...profile, [k]: e.target.value })} /></div>
                ))}
                <div className="ae-form-foot"><button className={btn} disabled={busy}>{busy ? 'Saving…' : `Save ${trackLabel} profile`}</button></div>
              </form>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
