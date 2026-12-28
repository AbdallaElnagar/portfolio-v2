import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Download, Mail, MapPin, Phone, ShieldCheck,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type { PortfolioProject } from '../../lib/supabase';

/**
 * IT home: a terminal session, not a landing page.
 * Sections keep the software ids (home/about/skills/projects/experience/contact)
 * so hash navigation works identically in both identities.
 */

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.45, ease: 'easeOut' as const },
};

function SectionHead({ index, cmd, title }: { index: string; cmd: string; title: string }) {
  return (
    <motion.div {...fadeUp} className="mb-10">
      <p className="text-xs tracking-[0.2em] text-amber-400/90">
        [{index}] $ {cmd}
      </p>
      <h2 className="mt-2 text-3xl font-black uppercase tracking-tight text-emerald-50 sm:text-4xl">
        {title}
        <span className="text-emerald-400">.</span>
      </h2>
      <div className="mt-4 h-px w-full bg-gradient-to-r from-emerald-500/60 via-emerald-500/20 to-transparent" />
    </motion.div>
  );
}

export function ItProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <motion.article
      {...fadeUp}
      className="group flex h-full flex-col border border-emerald-500/25 bg-[#070b09]/90 transition-colors hover:border-emerald-400/70"
    >
      <div className="flex items-center justify-between border-b border-emerald-500/20 px-4 py-2 text-[10px] tracking-[0.18em]">
        <span className="text-amber-400/90">CASE/{project.category || 'OPS'}</span>
        <span className="flex items-center gap-1.5 text-emerald-400">
          <span className="inline-block h-1.5 w-1.5 bg-emerald-400" />
          {project.featured ? 'PRIORITY' : 'LOGGED'}
        </span>
      </div>
      {project.image && (
        <div className="overflow-hidden border-b border-emerald-500/20">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="h-44 w-full object-cover opacity-80 grayscale-[35%] transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug text-emerald-50">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-emerald-100/60">
          {project.shortDescription}
        </p>
        {project.technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 6).map((t) => (
              <span key={t} className="border border-emerald-500/30 px-2 py-0.5 text-[10px] tracking-wider text-emerald-300/90">
                {t}
              </span>
            ))}
          </div>
        )}
        <Link
          to={`/projects/${project.id}`}
          className="mt-5 inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-amber-400 hover:text-amber-300"
        >
          OPEN CASE FILE <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </motion.article>
  );
}

export function ItEmptyProjects() {
  return (
    <div className="border border-dashed border-emerald-500/35 bg-[#070b09]/80 p-8 text-sm leading-relaxed text-emerald-100/60">
      <p><span className="text-emerald-400">$</span> query --track=it --table=cases</p>
      <p className="mt-2 text-amber-400/90">0 records returned.</p>
      <p className="mt-2">
        IT case files are added from the dashboard (<span className="text-emerald-300">/admin</span>,
        track = IT) and appear here automatically — no code changes needed.
      </p>
    </div>
  );
}

const OPS_AREAS = [
  {
    n: '01',
    title: 'Identity & Access',
    body: 'Active Directory, Entra ID, Group Policy, MFA and least-privilege access — the right people in, everyone else out.',
  },
  {
    n: '02',
    title: 'Endpoints & Microsoft 365',
    body: 'Exchange Online, Teams, SharePoint and Intune administration, licensing, and day-to-day user support that stays internal and fast.',
  },
  {
    n: '03',
    title: 'Network Operations',
    body: 'VLANs, VPN, DNS/DHCP and CCTV systems — segmented, documented, and troubleshot from the wire up.',
  },
  {
    n: '04',
    title: 'Backup & Security',
    body: 'Veeam backups with restore thinking, access reviews, and SOC fundamentals applied to real infrastructure.',
  },
];

export default function ItHome() {
  const { profile, skills, projects } = usePortfolio();
  const toolCount = skills.reduce((sum, g) => sum + g.skills.length, 0);
  const resume = profile.resume?.replace(/^\/public/, '');

  const bootLines = [
    `whoami            -> ${profile.name.toLowerCase().replace(/\s+/g, '.')}`,
    `role              -> ${profile.itRole}`,
    `location          -> ${profile.location}`,
    `modules loaded    -> ${skills.length} groups / ${toolCount} tools`,
    `case files        -> ${projects.length}`,
    'status            -> available for IT roles',
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* ── HERO / terminal session ─────────────────────────────── */}
      <section id="home" className="grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <p className="text-xs tracking-[0.22em] text-emerald-400">
            &gt; session started — it/systems mode
          </p>
          <h1 className="mt-5 text-5xl font-black uppercase leading-[0.95] tracking-tight text-emerald-50 sm:text-6xl xl:text-7xl">
            {profile.name.split(' ')[0]}
            <br />
            <span className="it-glow text-emerald-400">{profile.name.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="mt-5 inline-block border border-amber-400/50 bg-amber-400/10 px-3 py-1 text-sm font-bold uppercase tracking-[0.22em] text-amber-300">
            {profile.itRole}
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-emerald-100/70">
            Keeping identity, endpoints, networks and backups running — quietly,
            securely, and documented. Windows Server and Microsoft 365 administration
            with a security-first mindset.
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-emerald-100/50">
            <MapPin className="h-4 w-4 text-emerald-400" /> {profile.location}
            <span className="mx-1 text-emerald-500/40">|</span>
            <ShieldCheck className="h-4 w-4 text-emerald-400" /> Security+ in progress
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="bg-emerald-400 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-black transition-colors hover:bg-amber-400"
            >
              &gt; Open a ticket
            </a>
            {resume && (
              <a
                href={resume}
                download
                className="inline-flex items-center gap-2 border border-emerald-500/50 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-emerald-300 transition-colors hover:bg-emerald-400/10"
              >
                <Download className="h-4 w-4" /> Download CV
              </a>
            )}
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-3 border border-emerald-500/25 text-center">
            {[
              [String(skills.length).padStart(2, '0'), 'MODULES'],
              [String(toolCount).padStart(2, '0'), 'TOOLS'],
              [String(projects.length).padStart(2, '0'), 'CASE FILES'],
            ].map(([value, label], i) => (
              <div key={label} className={`flex flex-col px-2 py-4 ${i > 0 ? 'border-l border-emerald-500/25' : ''}`}>
                <dt className="order-2 mt-1 block text-[10px] tracking-[0.22em] text-emerald-100/45">{label}</dt>
                <dd className="order-1 text-3xl font-black text-emerald-300">{value}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        {/* terminal window */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
          className="border border-emerald-500/40 bg-[#040705]/95 shadow-[0_0_60px_rgba(16,185,129,0.12)]"
        >
          <div className="flex items-center justify-between border-b border-emerald-500/30 px-4 py-2.5 text-[11px] tracking-[0.16em] text-emerald-100/60">
            <span>abdalla@ops-console: ~/it</span>
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 bg-emerald-500/70" />
              <span className="h-2.5 w-2.5 bg-amber-400/80" />
              <span className="h-2.5 w-2.5 bg-red-500/70" />
            </span>
          </div>
          <div className="space-y-2.5 p-5 text-[13px] leading-relaxed sm:text-sm">
            <p className="text-emerald-100/50"># boot sequence</p>
            {bootLines.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 + i * 0.18 }}
                className="whitespace-pre-wrap break-all"
              >
                <span className="text-amber-400">$</span>{' '}
                <span className="text-emerald-100/85">{line}</span>{' '}
                <span className="text-emerald-400">[OK]</span>
              </motion.p>
            ))}
            <p className="pt-2">
              <span className="text-amber-400">$</span>{' '}
              <span className="it-cursor text-emerald-300">▊</span>
            </p>
          </div>
          <div className="grid grid-cols-2 border-t border-emerald-500/30 text-[11px] tracking-[0.14em]">
            <div className="border-r border-emerald-500/30 px-4 py-3">
              <span className="text-emerald-100/45">UPTIME</span>
              <span className="float-right font-bold text-emerald-300">STABLE</span>
            </div>
            <div className="px-4 py-3">
              <span className="text-emerald-100/45">INCIDENTS</span>
              <span className="float-right font-bold text-amber-300">HANDLED</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── PROFILE ─────────────────────────────────────────────── */}
      <section id="about" className="scroll-mt-32 py-16">
        <SectionHead index="02" cmd="cat profile.txt" title="Operator profile" />
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div {...fadeUp} className="border border-emerald-500/25 bg-[#070b09]/90 p-6 leading-relaxed text-emerald-100/70 sm:p-8">
            <p>
              System Administrator working across Windows Server, Active Directory and
              Microsoft 365 — user and group management, Group Policy, DNS/DHCP, backups
              and the daily operations that keep a company running.
            </p>
            <p className="mt-4">
              Background in software engineering means scripts, automation and clean
              documentation come naturally; current focus is infrastructure done properly,
              with cybersecurity (SOC) study layered on top.
            </p>
          </motion.div>
          <motion.dl {...fadeUp} className="border border-emerald-500/25 bg-[#070b09]/90 text-sm">
            {[
              ['OPERATOR', profile.name],
              ['ROLE', profile.itRole],
              ['BASE', profile.location],
              ['FOCUS', 'AD · M365 · Network · Backup'],
              ['CERT PATH', 'Security+ (in progress)'],
              ['STATUS', 'Open to IT roles'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 border-b border-emerald-500/15 px-5 py-3.5 last:border-b-0">
                <dt className="text-[11px] tracking-[0.2em] text-amber-400/90">{k}</dt>
                <dd className="text-right font-bold text-emerald-50">{v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      {/* ── STACK ───────────────────────────────────────────────── */}
      <section id="skills" className="scroll-mt-32 py-16">
        <SectionHead index="03" cmd="systemctl list-units --stack" title="Loaded modules" />
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((group, gi) => (
            <motion.div
              key={group.id ?? group.category}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: gi * 0.06 }}
              className="border border-emerald-500/25 bg-[#070b09]/90"
            >
              <div className="flex items-center justify-between border-b border-emerald-500/20 px-5 py-3">
                <h3 className="text-sm font-black uppercase tracking-[0.16em] text-emerald-50">
                  <span className="mr-2 text-amber-400">[{String(gi + 1).padStart(2, '0')}]</span>
                  {group.category}
                </h3>
                <span className="text-[10px] tracking-[0.18em] text-emerald-400">● ACTIVE</span>
              </div>
              <ul className="grid gap-x-6 px-5 py-4 text-sm sm:grid-cols-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-baseline gap-2 py-1.5 text-emerald-100/75">
                    <span className="text-emerald-400">[+]</span> {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CASES ───────────────────────────────────────────────── */}
      <section id="projects" className="scroll-mt-32 py-16">
        <SectionHead index="04" cmd="ls ./case-files" title="Case files" />
        {projects.length === 0 ? (
          <ItEmptyProjects />
        ) : (
          <>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.slice(0, 6).map((p) => (
                <ItProjectCard key={p.id} project={p} />
              ))}
            </div>
            <div className="mt-8">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 border border-emerald-500/50 px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-emerald-300 transition-colors hover:bg-emerald-400 hover:text-black"
              >
                View all case files <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </>
        )}
      </section>

      {/* ── OPS AREAS ───────────────────────────────────────────── */}
      <section id="experience" className="scroll-mt-32 py-16">
        <SectionHead index="05" cmd="tail -f operations.log" title="Operating areas" />
        <div className="border border-emerald-500/25 bg-[#070b09]/90">
          {OPS_AREAS.map((area, i) => (
            <motion.div
              key={area.n}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: i * 0.05 }}
              className="grid gap-2 border-b border-emerald-500/15 px-6 py-6 last:border-b-0 sm:grid-cols-[80px_260px_1fr] sm:gap-6"
            >
              <span className="text-2xl font-black text-emerald-500/50">{area.n}</span>
              <h3 className="font-black uppercase tracking-wide text-emerald-50">{area.title}</h3>
              <p className="text-sm leading-relaxed text-emerald-100/65">{area.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ─────────────────────────────────────────────── */}
      <section id="contact" className="scroll-mt-32 py-16 pb-24">
        <SectionHead index="06" cmd="./contact --open" title="Open a ticket" />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Mail, label: 'EMAIL', value: profile.email,
              href: `mailto:${profile.email}`,
            },
            ...(profile.phone
              ? [{ icon: Phone, label: 'PHONE', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` }]
              : []),
            {
              icon: MapPin, label: 'LOCATION', value: profile.location,
              href: profile.social.linkedin,
            },
          ].map(({ icon: Icon, label, value, href }) => (
            <motion.a
              key={label}
              {...fadeUp}
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="group border border-emerald-500/25 bg-[#070b09]/90 p-6 transition-colors hover:border-amber-400/70"
            >
              <Icon className="h-6 w-6 text-emerald-400 transition-colors group-hover:text-amber-300" />
              <p className="mt-4 text-[11px] tracking-[0.22em] text-amber-400/90">{label}</p>
              <p className="mt-1 break-all font-bold text-emerald-50">{value}</p>
            </motion.a>
          ))}
        </div>
        <motion.p {...fadeUp} className="mt-8 text-sm text-emerald-100/55">
          <span className="text-amber-400">$</span> response_time --expected{' '}
          <span className="text-emerald-300">"within one business day"</span>
          <span className="it-cursor ml-2 text-emerald-300">▊</span>
        </motion.p>
      </section>
    </div>
  );
}
