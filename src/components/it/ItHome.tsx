import { Link } from 'react-router-dom';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, Download, Mail, MapPin, Phone, ShieldCheck,
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import type { PortfolioProject } from '../../lib/supabase';
import { blurReveal, staggerParent, staggerChild, GlitchHeading, Typewriter, GlassCard } from './ItFx';

/**
 * IT home: cinematic navy stage, giant type, glass cards.
 * Sections keep the software ids (home/about/skills/projects/experience/contact)
 * so hash navigation works identically in both identities.
 */

function SectionHead({ index, kicker, title }: { index: string; kicker: string; title: string }) {
  return (
    <motion.div {...blurReveal} className="mb-12">
      <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-cyan-300">
        <span className="h-px w-10 bg-gradient-to-r from-cyan-300 to-transparent" />
        {index} — {kicker}
      </p>
      <GlitchHeading
        text={title}
        className="mt-4 max-w-full break-words text-[clamp(1.85rem,9.6vw,3.75rem)] font-black uppercase leading-[0.98] tracking-tight text-white"
      />
    </motion.div>
  );
}

export function ItProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <motion.article variants={staggerChild} className="h-full">
      <GlassCard className="group flex h-full flex-col overflow-hidden">
        {project.image && (
          <div className="relative overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-48 w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/90 via-transparent to-transparent" />
            <span className="absolute left-4 top-4 rounded-full border border-cyan-300/40 bg-[#020617]/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200 backdrop-blur">
              {project.category || 'Systems'}
            </span>
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          {!project.image && (
            <span className="mb-3 w-fit rounded-full border border-cyan-300/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cyan-200">
              {project.category || 'Systems'}
            </span>
          )}
          <h3 className="text-xl font-extrabold leading-snug text-white">{project.title}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-sky-100/60">
            {project.shortDescription}
          </p>
          {project.technologies.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 6).map((t) => (
                <span key={t} className="rounded-full bg-cyan-300/10 px-2.5 py-1 text-[11px] font-medium text-cyan-100/85">
                  {t}
                </span>
              ))}
            </div>
          )}
          <Link
            to={`/projects/${project.id}`}
            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition-colors hover:text-white"
          >
            View case <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </GlassCard>
    </motion.article>
  );
}

export function ItEmptyProjects() {
  return (
    <GlassCard className="border-dashed p-8 text-sm leading-relaxed text-sky-100/60 sm:p-10">
      <p className="text-lg font-bold text-white">Case files coming soon.</p>
      <p className="mt-2 max-w-xl">
        IT projects are added from the dashboard (<span className="text-cyan-300">/admin</span>,
        track = IT) and appear here automatically — no code changes needed.
      </p>
    </GlassCard>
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
    body: 'Exchange Online, Teams, SharePoint and Intune administration, licensing, and internal support that stays fast.',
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
  const resume = '/Abdalla_Elnagar_IT_CV.pdf';
  const first = profile.name.split(' ')[0];
  const rest = profile.name.split(' ').slice(1).join(' ');

  const heroRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const ghostX = useTransform(scrollY, [0, 900], [0, -140]);
  const photoY = useSpring(useTransform(heroProgress, [0, 1], [0, -90]), { stiffness: 60, damping: 20 });
  const photoRotate = useTransform(heroProgress, [0, 1], [0, -3]);
  const imgY = useTransform(heroProgress, [0, 1], ['-6%', '6%']);
  const glowScale = useTransform(heroProgress, [0, 1], [1, 1.25]);

  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section ref={heroRef} id="home" className="relative pb-20 pt-10 lg:pt-14">
        <motion.div aria-hidden style={{ x: ghostX }} className="it-outline-text pointer-events-none absolute -top-6 left-0 select-none whitespace-nowrap text-[19vw] font-black uppercase leading-none tracking-tighter">Systems</motion.div>
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="min-w-0">
            <motion.p initial={{opacity:0,y:18,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:.7}} className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-cyan-300">
              <span className="relative flex h-2 w-2"><span className="absolute h-full w-full animate-ping rounded-full bg-cyan-300 opacity-70"/><span className="relative h-2 w-2 rounded-full bg-cyan-300"/></span>
              IT / Systems — {profile.location}
            </motion.p>
            <h1 className="mt-6 font-black uppercase leading-[0.88] tracking-tighter">
              <motion.span initial={{opacity:0,y:60,filter:'blur(12px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:.85,delay:.08}} className="block text-[16vw] text-white sm:text-8xl lg:text-[6.5rem] xl:text-[7rem]">{first}</motion.span>
              <motion.span initial={{opacity:0,y:60,filter:'blur(12px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:.85,delay:.2}} className="block bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-600 bg-clip-text text-[16vw] text-transparent drop-shadow-[0_0_35px_rgba(34,211,238,0.35)] sm:text-8xl lg:text-[6.5rem] xl:text-[7rem]">{rest}</motion.span>
            </h1>
            <motion.div initial={{opacity:0,y:26}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.38}} className="mt-8">
              <p className="min-h-[2.5rem] text-2xl font-bold text-white sm:text-3xl"><Typewriter phrases={[profile.itRole,'Microsoft 365 Administrator','Active Directory · Entra ID','Network & Backup Operations']} /></p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-sky-100/65">Keeping identity, endpoints, networks and backups running — quietly, securely, and documented. Windows Server and Microsoft 365 administration with a security-first mindset.</p>
              <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-sky-100/50">
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-cyan-300"/>{profile.location}</span>
                <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-cyan-300"/>SOC</span>
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#contact" onClick={scrollTo('contact')} className="rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 px-7 py-3.5 text-sm font-black text-[#02101f] shadow-[0_14px_40px_rgba(34,211,238,0.35)] transition-transform hover:scale-[1.03]">Let&apos;s talk</a>
                <a href={resume} download className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-white/[0.04] px-7 py-3.5 text-sm font-bold text-cyan-100 backdrop-blur hover:bg-cyan-300/10"><Download className="h-4 w-4"/>Download CV</a>
              </div>
            </motion.div>
          </div>
          <motion.div style={{y:photoY,rotate:photoRotate}} className="relative mx-auto w-full max-w-[340px] lg:max-w-[360px]">
            <motion.div aria-hidden style={{scale:glowScale}} className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-cyan-400/35 via-blue-600/20 to-transparent blur-2xl"/>
            <motion.div aria-hidden animate={{rotate:360}} transition={{duration:14,repeat:Infinity,ease:'linear'}} className="absolute -inset-[3px] rounded-[2.1rem] bg-[conic-gradient(from_0deg,transparent_0deg,#22d3ee_70deg,transparent_140deg,#2563eb_220deg,transparent_300deg)] opacity-80"/>
            <motion.div initial={{opacity:0,y:70,scale:.96,filter:'blur(10px)'}} whileInView={{opacity:1,y:0,scale:1,filter:'blur(0px)'}} viewport={{once:false,amount:.35}} transition={{duration:1,ease:[0.16,1,0.3,1]}} whileHover={{scale:1.015}} className="relative overflow-hidden rounded-[2rem] border border-cyan-300/30 bg-[#020617] shadow-[0_30px_90px_rgba(0,0,0,0.65),0_0_60px_rgba(56,189,248,0.25)]">
              <motion.div animate={{y:[0,-10,0]}} transition={{duration:5,repeat:Infinity,ease:'easeInOut'}} className="relative aspect-[4/5] max-h-[440px] w-full overflow-hidden sm:aspect-[3/3.4]">
                <motion.img style={{y:imgY}} src="/images/abdalla.jpg" alt="Abdalla Elnagar" className="absolute inset-0 h-[112%] w-full scale-[1.08] object-cover object-[50%_18%]"/>
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/95 via-transparent to-cyan-300/10"/>
                <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:false}} transition={{delay:.35,duration:.7}} className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div><p className="text-[10px] font-bold uppercase tracking-[0.28em] text-cyan-300">System Administrator</p><p className="mt-1 text-xl font-black text-white">Alsafa Contracting</p></div>
                  <span className="rounded-full border border-cyan-300/40 bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-cyan-200 backdrop-blur">SOC</span>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
        <motion.div initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:false,amount:.4}} transition={{duration:.8}} className="relative mt-14">
          <GlassCard className="p-6 sm:p-7">
            <div className="grid items-center gap-6 md:grid-cols-[auto_1fr]">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-cyan-300">At a glance</p>
              <dl className="grid grid-cols-3 gap-4 text-center">
                {[[String(skills.length).padStart(2,'0'),'Stacks'],[String(toolCount).padStart(2,'0'),'Tools'],[String(projects.length).padStart(2,'0'),'Cases']].map(([value,label])=>(
                  <div key={label} className="flex flex-col"><dd className="order-1 bg-gradient-to-b from-white to-cyan-300 bg-clip-text text-4xl font-black text-transparent">{value}</dd><dt className="order-2 mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-sky-100/45">{label}</dt></div>
                ))}
              </dl>
            </div>
            <div className="mt-6 grid gap-3 border-t border-cyan-300/10 pt-5 text-sm sm:grid-cols-3">
              {[['Focus','AD · M365 · Network · Backup'],['Focus','SOC'],['Status','Open to IT roles']].map(([k,v],i)=>(
                <p key={i} className="flex justify-between gap-4 sm:block"><span className="text-sky-100/45">{k}</span><span className="font-semibold text-white sm:mt-1 sm:block">{v}</span></p>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────── */}
      <section id="about" className="scroll-mt-32 py-20">
        <SectionHead index="01" kicker="About" title="The operator" />
        <motion.div {...staggerParent} className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div variants={staggerChild}>
            <GlassCard className="h-full p-7 leading-relaxed text-sky-100/70 sm:p-9">
              <p className="text-lg text-sky-50/90">
                System Administrator working across Windows Server, Active Directory and
                Microsoft 365 — user and group management, Group Policy, DNS/DHCP, backups
                and the daily operations that keep a company running.
              </p>
              <p className="mt-4">
                A background in software engineering means scripts, automation and clean
                documentation come naturally; the current focus is infrastructure done
                properly at Alsafa Contracting, with cybersecurity (SOC) study layered on top.
              </p>
            </GlassCard>
          </motion.div>
          <motion.div variants={staggerChild}>
            <GlassCard className="h-full p-2">
              <dl className="text-sm">
                {[
                  ['Name', profile.name],
                  ['Role', profile.itRole],
                  ['Base', profile.location],
                  ['Focus', 'AD · M365 · Network · Backup'],
                  ['Focus', 'SOC'],
                  ['Status', 'Open to IT roles'],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 border-b border-cyan-300/[0.08] px-5 py-4 last:border-b-0">
                    <dt className="text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-300/90">{k}</dt>
                    <dd className="text-right font-semibold text-white">{v}</dd>
                  </div>
                ))}
              </dl>
            </GlassCard>
          </motion.div>
        </motion.div>
      </section>

      {/* ── STACK ────────────────────────────────────────────────── */}
      <section id="skills" className="scroll-mt-32 py-20">
        <SectionHead index="02" kicker="Stack" title="What I run" />
        <motion.div {...staggerParent} className="grid gap-6 md:grid-cols-2">
          {skills.map((group, gi) => (
            <motion.div key={group.id ?? group.category} variants={staggerChild}>
              <GlassCard className="group h-full p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-extrabold text-white">{group.category}</h3>
                  <span className="bg-gradient-to-b from-cyan-300/60 to-blue-600/20 bg-clip-text text-4xl font-black leading-none text-transparent">
                    {String(gi + 1).padStart(2, '0')}
                  </span>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-3.5 py-1.5 text-[13px] font-medium text-sky-100/85 transition-colors hover:border-cyan-300/60 hover:text-white"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── WORK ─────────────────────────────────────────────────── */}
      <section id="projects" className="scroll-mt-32 py-20">
        <SectionHead index="03" kicker="Work" title="Case files" />
        {projects.length === 0 ? (
          <motion.div {...blurReveal}>
            <ItEmptyProjects />
          </motion.div>
        ) : (
          <>
            <motion.div {...staggerParent} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.slice(0, 6).map((p) => (
                <ItProjectCard key={p.id} project={p} />
              ))}
            </motion.div>
            <motion.div {...blurReveal} className="mt-10">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-white/[0.04] px-7 py-3.5 text-sm font-bold text-cyan-100 backdrop-blur transition-colors hover:bg-cyan-300 hover:text-[#02101f]"
              >
                View all case files <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </>
        )}
      </section>

      {/* ── OPS AREAS ────────────────────────────────────────────── */}
      <section id="experience" className="scroll-mt-32 py-20">
        <SectionHead index="04" kicker="Experience" title="System Administrator — Alsafa Contracting" />
        <p className="mb-10 max-w-2xl text-sky-100/70">Currently working as a System Administrator at Alsafa Contracting — Active Directory, Microsoft 365, networking, backups and SOC.</p>
        <motion.div {...staggerParent} className="grid gap-6 sm:grid-cols-2">
          {OPS_AREAS.map((area) => (
            <motion.div key={area.n} variants={staggerChild}>
              <GlassCard className="group relative h-full overflow-hidden p-7 sm:p-8">
                <span
                  aria-hidden
                  className="it-outline-text pointer-events-none absolute -right-2 -top-5 select-none text-8xl font-black leading-none transition-transform duration-500 group-hover:-translate-y-1"
                >
                  {area.n}
                </span>
                <h3 className="relative text-xl font-extrabold text-white">{area.title}</h3>
                <p className="relative mt-3 max-w-md text-sm leading-relaxed text-sky-100/60">
                  {area.body}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────── */}
      <section id="contact" className="scroll-mt-32 py-20 pb-28">
        <SectionHead index="05" kicker="Contact" title="Start a conversation" />
        <motion.div {...staggerParent} className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
            ...(profile.phone
              ? [{ icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` }]
              : []),
            { icon: MapPin, label: 'Location · LinkedIn', value: profile.location, href: profile.social.linkedin },
          ].map(({ icon: Icon, label, value, href }) => (
            <motion.a
              key={label}
              variants={staggerChild}
              href={href}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="group block"
            >
              <GlassCard className="h-full p-7">
                <div className="flex items-start justify-between">
                  <span className="rounded-2xl bg-gradient-to-br from-cyan-300/25 to-blue-600/25 p-3">
                    <Icon className="h-6 w-6 text-cyan-200" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-cyan-300/60 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-200" />
                </div>
                <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.24em] text-cyan-300">{label}</p>
                <p className="mt-1.5 break-all text-lg font-bold text-white">{value}</p>
              </GlassCard>
            </motion.a>
          ))}
        </motion.div>
        <motion.p {...blurReveal} className="mt-10 text-sm text-sky-100/50">
          Usually replies within one business day.
        </motion.p>
      </section>
    </div>
  );
}
