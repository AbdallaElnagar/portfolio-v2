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
function TrackField({ editing, setEditing }: any) {
  return (
    <div className="ae-field"><label className={label}>Track</label>
      <select className={input} value={editing.track} onChange={(e) => setEditing({ ...editing, track: e.target.value as Track })}>
        <option value="software">Software</option><option value="it">IT / Systems</option>
      </select></div>
  );
}

export default function AdminPage() {
  const { reload } = usePortfolio();
  const [user, setUser] = useState<any>(null);
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [tab, setTab] = useState<Tab>('projects');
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
    const p = await supabase!.from('projects').insert(fallbackProjects.map((x, i) => projectToRow({ ...x, sortOrder: i })));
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
  const shownProjects = projects.filter((p) => !q || `${p.title} ${p.category} ${p.track} ${(p.technologies ?? []).join(' ')}`.toLowerCase().includes(q));
  const shownSkills = skills.filter((s) => !q || `${s.category} ${s.track} ${(s.skills ?? []).join(' ')}`.toLowerCase().includes(q));
  const titles: Record<Tab, string> = { projects: 'Projects', skills: 'Skills', profile: 'Profile' };

  return (
    <div className="ae-admin">
      <div className="ae-shell">
        <aside className="ae-side">
          <div className="ae-brand"><img src="/logo.png" alt="AE" /><div><b>Abdalla Elnagar</b><span>ADMIN DASHBOARD</span></div></div>
          <nav className="ae-nav">
            {(['projects', 'skills', 'profile'] as Tab[]).map((t) => (
              <button key={t} className={tab === t ? 'on' : ''} onClick={() => { setTab(t); setEditing(null); setQuery(''); }}>
                {titles[t]}<em>{t === 'projects' ? projects.length : t === 'skills' ? skills.length : 'AE'}</em>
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
              <div className="ae-eyebrow">Portfolio control</div>
              <h1>{titles[tab]}<i>.</i></h1>
              <p className="ae-sub">{tab === 'projects' ? 'Add, edit and publish the work shown on your portfolio.' : tab === 'skills' ? 'Manage the skill groups shown in the Software and IT sections.' : 'Your name, roles, links and bio across the site.'}</p>
            </div>
            <div className="ae-actions">
              <button className={ghost} onClick={seed} disabled={busy}>Import local data</button>
              <a className={ghost} href="/">View site ↗</a>
              <button className={`${ghost} ae-danger`} onClick={() => supabase!.auth.signOut()}>Sign out</button>
            </div>
          </div>

          <div className="ae-stats">
            <div className="ae-stat"><b>{projects.length}</b><span>Projects</span></div>
            <div className="ae-stat"><b>{projects.filter((p) => p.published).length}</b><span>Published</span></div>
            <div className="ae-stat"><b>{skills.length}</b><span>Skill groups</span></div>
            <div className="ae-stat"><b>{projects.filter((p) => p.track === 'it').length}</b><span>IT projects</span></div>
          </div>

          {tab === 'projects' && !editing && (
            <section className="ae-panel">
              <div className="ae-panel-head">
                <h2>All projects</h2>
                <input className="ae-search" placeholder="Search projects…" value={query} onChange={(e) => setQuery(e.target.value)} />
                <button className={btn} onClick={() => setEditing({ track: 'software', title: '', category: 'Full Stack', featured: false, published: true, sort_order: projects.length, imagesText: '', techText: '', featuresText: '', challengesText: '', solutionsText: '' })}>+ New project</button>
              </div>
              {shownProjects.length ? (
                <div className="ae-grid">
                  {shownProjects.map((p) => (
                    <article key={p.id} className="ae-card">
                      {p.image && <img src={p.image} alt="" loading="lazy" />}
                      <div className="ae-card-body">
                        <span className={`ae-badge${p.published ? '' : ' draft'}`}>{p.published ? 'Published' : 'Draft'}{p.featured ? ' · Featured' : ''}</span>
                        <h3>{p.title}</h3>
                        <div className="ae-meta">{p.track} · {p.category}</div>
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
              ) : <div className="ae-empty">{projects.length ? 'No projects match your search.' : 'No projects yet — use “Import local data” or add your first project.'}</div>}
            </section>
          )}

          {tab === 'projects' && editing && (
            <section className="ae-panel">
              <div className="ae-panel-head"><h2>{editing.id ? 'Edit project' : 'New project'}</h2></div>
              <form onSubmit={saveProject} className="ae-form">
                <div className="ae-section-title">Basics</div>
                <TrackField editing={editing} setEditing={setEditing} /><Field editing={editing} setEditing={setEditing} k="title" name="Title" /><Field editing={editing} setEditing={setEditing} k="category" name="Category" /><Field editing={editing} setEditing={setEditing} k="badge" name="Badge (optional)" />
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
                <h2>Skill groups</h2>
                <input className="ae-search" placeholder="Search skills…" value={query} onChange={(e) => setQuery(e.target.value)} />
                <button className={btn} onClick={() => setEditing({ track: 'software', category: '', skillsText: '', sort_order: skills.length })}>+ New skill group</button>
              </div>
              {shownSkills.length ? (
                <div className="ae-grid">
                  {shownSkills.map((s) => (
                    <article key={s.id} className="ae-card"><div className="ae-card-body">
                      <div className="ae-meta">{s.track}</div>
                      <h3>{s.category}</h3>
                      <div className="ae-tags">{(s.skills ?? []).map((t: string) => <span key={t}>{t}</span>)}</div>
                      <div className="ae-card-foot">
                        <button className={btn} onClick={() => setEditing({ ...s, skillsText: (s.skills ?? []).join(', ') })}>Edit</button>
                        <button className={`${ghost} ae-danger`} onClick={() => remove('skills', s.id)}>Delete</button>
                      </div>
                    </div></article>
                  ))}
                </div>
              ) : <div className="ae-empty">{skills.length ? 'No skill groups match your search.' : 'No skill groups yet — add your first one.'}</div>}
            </section>
          )}

          {tab === 'skills' && editing && (
            <section className="ae-panel">
              <div className="ae-panel-head"><h2>{editing.id ? 'Edit skill group' : 'New skill group'}</h2></div>
              <form onSubmit={saveSkill} className="ae-form">
                <TrackField editing={editing} setEditing={setEditing} /><Field editing={editing} setEditing={setEditing} k="category" name="Category" /><Field editing={editing} setEditing={setEditing} k="sort_order" name="Sort order" />
                <div className="ae-field wide"><Field editing={editing} setEditing={setEditing} k="skillsText" name="Skills (comma separated)" area /></div>
                <div className="ae-form-foot"><button className={btn} disabled={busy}>{busy ? 'Saving…' : 'Save skills'}</button>
                  <button type="button" className={ghost} onClick={() => setEditing(null)}>Cancel</button></div>
              </form>
            </section>
          )}

          {tab === 'profile' && profile && (
            <section className="ae-panel">
              <div className="ae-panel-head"><h2>Public profile</h2></div>
              <form onSubmit={saveProfile} className="ae-form">
                {([['name', 'Name'], ['role', 'Software role'], ['it_role', 'IT role'], ['location', 'Location'], ['email', 'Email'], ['phone', 'Phone'], ['github', 'GitHub'], ['linkedin', 'LinkedIn'], ['twitter', 'Twitter / X'], ['resume', 'Resume path']] as const).map(([k, name]) => (
                  <div key={k} className="ae-field"><label className={label}>{name}</label>
                    <input className={input} value={profile[k] ?? ''} onChange={(e) => setProfile({ ...profile, [k]: e.target.value })} /></div>
                ))}
                <div className="ae-field wide"><label className={label}>Tagline</label>
                  <textarea className={input} rows={2} value={profile.tagline ?? ''} onChange={(e) => setProfile({ ...profile, tagline: e.target.value })} /></div>
                <div className="ae-field wide"><label className={label}>Bio</label>
                  <textarea className={input} rows={5} value={profile.bio ?? ''} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} /></div>
                <div className="ae-form-foot"><button className={btn} disabled={busy}>{busy ? 'Saving…' : 'Save profile'}</button></div>
              </form>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
