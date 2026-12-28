import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { supabase, isSupabaseConfigured, projectToRow, fallbackProjects, fallbackSkills, fallbackProfile, Track } from '../lib/supabase';
import { usePortfolio } from '../context/PortfolioContext';

const input = 'w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white outline-none focus:border-cyan-400/60';
const label = 'block text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-1';
const btn = 'px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest bg-cyan-400 text-black hover:bg-cyan-300 disabled:opacity-50';
const ghost = 'px-3 py-1.5 rounded-lg text-xs font-bold border border-white/15 text-gray-300 hover:text-white';
const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean);
const csv = (s: string) => s.split(',').map((x) => x.trim()).filter(Boolean);

type Tab = 'projects' | 'skills' | 'profile';

function Field({ k, name, area, editing, setEditing }: any) {
  return (
    <div><label className={label}>{name}</label>
      {area
        ? <textarea className={input} rows={4} value={editing[k] ?? ''} onChange={(e) => setEditing({ ...editing, [k]: e.target.value })} />
        : <input className={input} value={editing[k] ?? ''} onChange={(e) => setEditing({ ...editing, [k]: e.target.value })} />}
    </div>
  );
}
function TrackField({ editing, setEditing }: any) {
  return (
    <div><label className={label}>Track</label>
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
    <div className="min-h-screen flex items-center justify-center px-6 text-center">
      <p className="text-gray-300 max-w-md">Supabase is not configured yet. Add <code className="text-cyan-400">VITE_SUPABASE_URL</code> and <code className="text-cyan-400">VITE_SUPABASE_ANON_KEY</code> to your environment, then redeploy.</p>
    </div>
  );

  const login = async (e: any) => {
    e.preventDefault(); setBusy(true);
    const { error } = await supabase!.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) toast.error(error.message); else toast.success('Welcome back');
  };

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <form onSubmit={login} className="w-full max-w-sm bg-black/60 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
        <h1 className="text-2xl font-black text-white mb-1">AE <span className="text-cyan-400">Admin</span></h1>
        <p className="text-gray-400 text-sm mb-6">Sign in to manage your portfolio.</p>
        <label className={label}>Email</label>
        <input className={input} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <label className={`${label} mt-4`}>Password</label>
        <input className={input} type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className={`${btn} w-full mt-6`} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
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


  return (
    <div className="min-h-screen px-4 sm:px-8 py-10 max-w-5xl mx-auto relative z-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-3xl font-black text-white">AE <span className="text-cyan-400">Admin</span></h1>
        <div className="flex gap-2">
          <button className={ghost} onClick={seed} disabled={busy}>Import local data</button>
          <a className={ghost} href="/">View site</a>
          <button className={ghost} onClick={() => supabase!.auth.signOut()}>Sign out</button>
        </div>
      </div>

      <div className="flex gap-2 mb-8">
        {(['projects', 'skills', 'profile'] as Tab[]).map((t) => (
          <button key={t} onClick={() => { setTab(t); setEditing(null); }}
            className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest ${tab === t ? 'bg-cyan-400 text-black' : 'border border-white/15 text-gray-300'}`}>{t}</button>
        ))}
      </div>

      {tab === 'projects' && !editing && (
        <div>
          <button className={btn} onClick={() => setEditing({ track: 'software', title: '', category: 'Full Stack', featured: false, published: true, sort_order: projects.length, imagesText: '', techText: '', featuresText: '', challengesText: '', solutionsText: '' })}>+ New project</button>
          <div className="mt-6 space-y-3">
            {projects.map((p) => (
              <div key={p.id} className="flex items-center justify-between gap-4 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                <div><p className="text-white font-bold">{p.title}</p>
                  <p className="text-xs text-gray-400 uppercase tracking-widest">{p.track} · {p.category}{p.published ? '' : ' · draft'}</p></div>
                <div className="flex gap-2 shrink-0">
                  <button className={ghost} onClick={() => setEditing({ ...p, imagesText: (p.images ?? []).join('\n'), techText: (p.technologies ?? []).join(', '), featuresText: (p.features ?? []).join('\n'), challengesText: (p.challenges ?? []).join('\n'), solutionsText: (p.solutions ?? []).join('\n') })}>Edit</button>
                  <button className={ghost} onClick={() => remove('projects', p.id)}>Delete</button>
                </div>
              </div>
            ))}
            {!projects.length && <p className="text-gray-400">No projects yet — use “Import local data” or add one.</p>}
          </div>
        </div>
      )}

      {tab === 'projects' && editing && (
        <form onSubmit={saveProject} className="grid sm:grid-cols-2 gap-4 bg-black/50 border border-white/10 rounded-2xl p-6">
          <TrackField editing={editing} setEditing={setEditing} /><Field editing={editing} setEditing={setEditing} k="title" name="Title" /><Field editing={editing} setEditing={setEditing} k="category" name="Category" /><Field editing={editing} setEditing={setEditing} k="badge" name="Badge (optional)" />
          <Field editing={editing} setEditing={setEditing} k="image" name="Cover image URL / path" /><Field editing={editing} setEditing={setEditing} k="sort_order" name="Sort order" />
          <div className="sm:col-span-2"><Field editing={editing} setEditing={setEditing} k="short_description" name="Short description" area /></div>
          <div className="sm:col-span-2"><Field editing={editing} setEditing={setEditing} k="long_description" name="Long description" area /></div>
          <Field editing={editing} setEditing={setEditing} k="live_demo" name="Live demo URL" /><Field editing={editing} setEditing={setEditing} k="github" name="GitHub URL" />
          <Field editing={editing} setEditing={setEditing} k="frontend_repo" name="Frontend repo" /><Field editing={editing} setEditing={setEditing} k="backend_repo" name="Backend repo" />
          <div className="sm:col-span-2"><Field editing={editing} setEditing={setEditing} k="techText" name="Technologies (comma separated)" /></div>
          <Field editing={editing} setEditing={setEditing} k="imagesText" name="Gallery images (one per line)" area /><Field editing={editing} setEditing={setEditing} k="featuresText" name="Features (one per line)" area />
          <Field editing={editing} setEditing={setEditing} k="challengesText" name="Challenges (one per line)" area /><Field editing={editing} setEditing={setEditing} k="solutionsText" name="Solutions (one per line)" area />
          <label className="flex items-center gap-2 text-sm text-gray-300"><input type="checkbox" checked={!!editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} /> Featured</label>
          <label className="flex items-center gap-2 text-sm text-gray-300"><input type="checkbox" checked={!!editing.published} onChange={(e) => setEditing({ ...editing, published: e.target.checked })} /> Published</label>
          <div className="sm:col-span-2 flex gap-2"><button className={btn} disabled={busy}>Save project</button>
            <button type="button" className={ghost} onClick={() => setEditing(null)}>Cancel</button></div>
        </form>
      )}

      {tab === 'skills' && !editing && (
        <div>
          <button className={btn} onClick={() => setEditing({ track: 'software', category: '', skillsText: '', sort_order: skills.length })}>+ New skill group</button>
          <div className="mt-6 space-y-3">
            {skills.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-4 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
                <div><p className="text-white font-bold">{s.category}</p>
                  <p className="text-xs text-gray-400">{s.track} · {(s.skills ?? []).join(', ')}</p></div>
                <div className="flex gap-2 shrink-0">
                  <button className={ghost} onClick={() => setEditing({ ...s, skillsText: (s.skills ?? []).join(', ') })}>Edit</button>
                  <button className={ghost} onClick={() => remove('skills', s.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'skills' && editing && (
        <form onSubmit={saveSkill} className="grid sm:grid-cols-2 gap-4 bg-black/50 border border-white/10 rounded-2xl p-6">
          <TrackField editing={editing} setEditing={setEditing} /><Field editing={editing} setEditing={setEditing} k="category" name="Category" /><Field editing={editing} setEditing={setEditing} k="sort_order" name="Sort order" />
          <div className="sm:col-span-2"><Field editing={editing} setEditing={setEditing} k="skillsText" name="Skills (comma separated)" area /></div>
          <div className="sm:col-span-2 flex gap-2"><button className={btn} disabled={busy}>Save skills</button>
            <button type="button" className={ghost} onClick={() => setEditing(null)}>Cancel</button></div>
        </form>
      )}

      {tab === 'profile' && profile && (
        <form onSubmit={saveProfile} className="grid sm:grid-cols-2 gap-4 bg-black/50 border border-white/10 rounded-2xl p-6">
          {([['name', 'Name'], ['role', 'Software role'], ['it_role', 'IT role'], ['location', 'Location'], ['email', 'Email'], ['phone', 'Phone'], ['github', 'GitHub'], ['linkedin', 'LinkedIn'], ['twitter', 'Twitter / X'], ['resume', 'Resume path']] as const).map(([k, name]) => (
            <div key={k}><label className={label}>{name}</label>
              <input className={input} value={profile[k] ?? ''} onChange={(e) => setProfile({ ...profile, [k]: e.target.value })} /></div>
          ))}
          <div className="sm:col-span-2"><label className={label}>Tagline</label>
            <textarea className={input} rows={2} value={profile.tagline ?? ''} onChange={(e) => setProfile({ ...profile, tagline: e.target.value })} /></div>
          <div className="sm:col-span-2"><label className={label}>Bio</label>
            <textarea className={input} rows={5} value={profile.bio ?? ''} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} /></div>
          <div className="sm:col-span-2"><button className={btn} disabled={busy}>Save profile</button></div>
        </form>
      )}
    </div>
  );
}
