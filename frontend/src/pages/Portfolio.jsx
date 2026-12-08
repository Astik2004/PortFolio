import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Send,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { api, fallbackPortfolio } from '../lib/api';

const ARCH_LAYERS = [
  {
    step: '01',
    name: 'CLIENT / UI',
    stack: 'React · Angular · TypeScript · Tailwind CSS',
    detail: 'Responsive dashboards, interactive forms, and clean admin interfaces.',
  },
  {
    step: '02',
    name: 'APPLICATION / API',
    stack: 'Java · Spring Boot · Spring Data JPA · J2EE · Node.js',
    detail: 'RESTful APIs, Core Banking (CBS & LOS) workflows, JWT auth, and AES encryption.',
  },
  {
    step: '03',
    name: 'DATA & CACHING',
    stack: 'MySQL · PostgreSQL · MongoDB · Redis · Liquibase',
    detail: 'SQL query optimization, schema versioning, and fast session/cache layers.',
  },
  {
    step: '04',
    name: 'CLOUD & DEVOPS',
    stack: 'AWS (EC2, RDS, S3) · Docker · Kubernetes · Jenkins',
    detail: 'Containerized deployments, autoscaling, TLS ingress, and CI/CD pipelines.',
  },
  {
    step: '05',
    name: 'APPLIED AI (R&D)',
    stack: 'Spring AI · RAG Pipelines · OpenAI · Groq',
    detail: 'Document-grounded retrieval assistants built in personal Java/React projects.',
  },
];

export default function Portfolio() {
  const [data, setData] = useState(fallbackPortfolio);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [activeLayer, setActiveLayer] = useState('02');

  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sendStatus, setSendStatus] = useState(null);

  useEffect(() => {
    let active = true;
    api
      .get('/api/portfolio')
      .then((res) => {
        if (active && res.data?.profile) {
          setData(res.data);
        }
      })
      .catch(() => {
        // Keep fallback data if backend is cold-starting
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const { profile, experiences, projects, skillGroups } = data;
  const avatarSrc = profile?.avatarUrl || '/photo.avif';

  const copyEmail = () => {
    if (!profile?.email) return;
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSendStatus(null);
    try {
      await api.post('/api/contact', form);
      setSendStatus({ type: 'ok', text: 'Transmission received! I will reply soon.' });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setSendStatus({
        type: 'err',
        text: err.response?.data?.error || 'Could not send message. Please email directly.',
      });
    } finally {
      setSending(false);
    }
  };

  const selectedLayer = ARCH_LAYERS.find((l) => l.step === activeLayer) || ARCH_LAYERS[1];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05070b] bg-grid-subtle text-zinc-100">
      {/* Ambient Hero Aura */}
      <div className="hero-aura pointer-events-none fixed inset-0 z-0" />

      {/* Minimal Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#05070b]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#top" className="group flex items-center gap-2.5 font-display text-sm font-bold tracking-tight text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 font-mono text-xs text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.25)] transition group-hover:bg-emerald-500/20">
              AY
            </span>
            <span>{profile?.name || 'Astik Yadav'}</span>
          </a>

          <nav className="hidden items-center gap-6 font-mono text-xs text-zinc-400 md:flex">
            <a href="#about" className="transition hover:text-emerald-400">01.About</a>
            <a href="#experience" className="transition hover:text-emerald-400">02.Experience</a>
            <a href="#projects" className="transition hover:text-emerald-400">03.Projects</a>
            <a href="#architecture" className="transition hover:text-emerald-400">04.Architecture</a>
            <a href="#skills" className="transition hover:text-emerald-400">05.Skills</a>
            <a href="#contact" className="transition hover:text-emerald-400">06.Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            {profile?.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
              >
                Resume <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <Link
              to="/admin"
              title="Admin CMS"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-xs text-zinc-400 transition hover:border-emerald-500/40 hover:text-emerald-300"
            >
              <Lock className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Admin</span>
            </Link>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl space-y-20 px-4 py-10 sm:px-6 sm:py-14">
        {/* 01 // BENTO HERO & OVERVIEW */}
        <section id="about" className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs tracking-widest text-emerald-400">
              01 // SYSTEM_OVERVIEW
            </span>
            <span className="font-mono text-[11px] text-zinc-500">
              {loading ? 'SYNCING_DB...' : 'SYSTEM_ONLINE'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Main Identity Bento Card */}
            <div className="bento-card flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-9 lg:col-span-8">
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" />

              <div className="relative space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    {profile?.statusText}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                    {profile?.location}
                  </span>
                </div>

                <div>
                  <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {profile?.name}
                  </h1>
                  <p className="mt-2.5 bg-gradient-to-r from-emerald-400 via-cyan-300 to-indigo-400 bg-clip-text font-display text-lg font-bold text-transparent sm:text-2xl">
                    {profile?.role}
                  </p>
                </div>

                <p className="border-l-2 border-emerald-500/50 pl-4 text-base font-medium leading-relaxed text-zinc-200">
                  {profile?.headline}
                </p>
                <p className="text-sm leading-relaxed text-zinc-400">{profile?.bio}</p>
              </div>

              <div className="relative mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(16,185,129,0.28)] transition hover:brightness-110"
                >
                  <Mail className="h-4 w-4" /> Get in Touch
                </a>
                {profile?.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-emerald-500/40 hover:bg-white/[0.08]"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                )}
                {profile?.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-cyan-500/40 hover:bg-white/[0.08]"
                  >
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                )}
              </div>
            </div>

            {/* Right Bento Stack */}
            <div className="flex flex-col gap-4 lg:col-span-4">
              {/* Profile Photo Bento Card */}
              <div className="bento-card group relative overflow-hidden rounded-2xl p-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#06080d]">
                  {!imgError ? (
                    <img
                      src={avatarSrc}
                      alt={profile?.name || 'Astik Yadav'}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-emerald-500/15 via-[#070b12] to-cyan-500/15">
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-500/10 font-display text-2xl font-extrabold text-emerald-300">
                        AY
                      </span>
                      <span className="font-mono text-[11px] text-zinc-400">
                        Add /public/photo.avif or URL in Admin
                      </span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#05070b]/90 to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-zinc-300">
                    <span className="rounded border border-emerald-500/30 bg-[#05070b]/80 px-2 py-0.5 text-emerald-300">
                      DEV // {profile?.location?.toUpperCase() || 'NOIDA'}
                    </span>
                    <span className="text-zinc-400">ASTIK_YADAV</span>
                  </div>
                </div>
              </div>

              <div className="bento-card rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-wider text-zinc-400">
                    PRODUCTION_EXPERIENCE
                  </span>
                  <Server className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="mt-2.5 flex items-baseline gap-2.5">
                  <span className="font-display text-4xl font-extrabold text-white">
                    {profile?.experienceYears || '1.5+'}
                  </span>
                  <span className="text-xs leading-snug text-zinc-400">
                    Years in Core Banking &amp; Enterprise IoT
                  </span>
                </div>
              </div>

              <div className="bento-card flex-1 rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] tracking-wider text-emerald-400">
                    CURRENT_FOCUS
                  </span>
                  <Terminal className="h-4 w-4 text-zinc-500" />
                </div>
                <ul className="mt-3.5 space-y-2.5">
                  {(profile?.currentFocus || []).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {profile?.education?.degree && (
                <div className="bento-card rounded-2xl p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] tracking-wider text-zinc-400">
                      EDUCATION
                    </span>
                    <GraduationCap className="h-4 w-4 text-cyan-400" />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white">{profile.education.degree}</p>
                  <p className="mt-0.5 text-xs text-zinc-400">{profile.education.institution}</p>
                  <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                    <span>{profile.education.period}</span>
                    {profile.education.cgpa && (
                      <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                        CGPA {profile.education.cgpa}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 02 // EXPERIENCE TIMELINE */}
        <section id="experience" className="space-y-6">
          <div>
            <span className="font-mono text-xs tracking-widest text-emerald-400">
              02 // PROFESSIONAL_TIMELINE
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Where I&apos;ve Engineered Systems
            </h2>
          </div>

          <div className="relative space-y-6 pl-6 sm:pl-8">
            <div className="timeline-rail absolute bottom-4 left-2 top-3 w-[2px] rounded-full sm:left-3" />

            {experiences.map((exp) => (
              <article key={exp._id} className="bento-card relative rounded-2xl p-6 sm:p-7">
                <span className="absolute -left-[22px] top-7 h-3 w-3 rounded-full border-2 border-[#05070b] bg-emerald-400 shadow-[0_0_10px_#34d399] sm:-left-[26px]" />

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{exp.company}</h3>
                    <p className="text-sm font-medium text-emerald-400">
                      {exp.role}
                      {exp.projectTitle ? ` · ${exp.projectTitle}` : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-400">
                    <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-emerald-300">
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1">
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                {exp.summary && (
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{exp.summary}</p>
                )}

                {exp.highlights?.length > 0 && (
                  <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#06080d]/80 p-4">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                      Key Impact
                    </span>
                    <ul className="mt-2.5 space-y-2">
                      {exp.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-400">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-400" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {exp.techStack?.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* 03 // PROJECTS BENTO GRID */}
        <section id="projects" className="space-y-6">
          <div>
            <span className="font-mono text-xs tracking-widest text-emerald-400">
              03 // SELECTED_WORKS
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Featured Builds
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((project, index) => (
              <article
                key={project._id}
                className="bento-card flex flex-col justify-between overflow-hidden rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                      <Sparkles className="h-3 w-3" />
                      {project.category}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-zinc-600">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5 text-zinc-400 transition hover:border-emerald-500/40 hover:text-white"
                          title="Source Code"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-lg border border-white/10 bg-white/[0.03] p-1.5 text-zinc-400 transition hover:border-cyan-500/40 hover:text-white"
                          title="Live Demo"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  {project.tagline && (
                    <p className="mt-1 text-sm font-medium text-zinc-300">{project.tagline}</p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>

                  {project.impact && (
                    <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                        Architecture &amp; Impact
                      </span>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-300">{project.impact}</p>
                    </div>
                  )}
                </div>

                {project.techStack?.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* 04 // INTERACTIVE SYSTEM ARCHITECTURE */}
        <section id="architecture" className="space-y-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs tracking-widest text-emerald-400">
                04 // SYSTEM_ARCHITECTURE
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                End-to-End Stack Blueprint
              </h2>
            </div>
            <span className="font-mono text-xs text-zinc-500">
              CLICK A LAYER TO INSPECT
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-7">
              {ARCH_LAYERS.map((layer) => {
                const isActive = layer.step === activeLayer;
                return (
                  <button
                    key={layer.step}
                    type="button"
                    onClick={() => setActiveLayer(layer.step)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition ${
                      isActive
                        ? 'border-emerald-500/60 bg-emerald-500/10 shadow-[0_0_24px_rgba(16,185,129,0.12)]'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isActive ? 'text-emerald-400' : 'text-zinc-500'
                        }`}
                      >
                        {layer.step}
                      </span>
                      <span className="font-display text-sm font-bold tracking-wide text-white">
                        {layer.name}
                      </span>
                    </div>
                    <span className="hidden truncate font-mono text-[11px] text-zinc-400 sm:inline">
                      {layer.stack}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="bento-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-emerald-400">
                    LAYER_{selectedLayer.step}
                  </span>
                  <Layers className="h-4 w-4 text-cyan-400" />
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {selectedLayer.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {selectedLayer.detail}
                </p>
              </div>
              <div className="mt-6 rounded-xl border border-white/10 bg-[#06080d] p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Technologies
                </span>
                <p className="mt-1 font-mono text-xs leading-relaxed text-cyan-300">
                  {selectedLayer.stack}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 05 // SKILLS BENTO MATRIX */}
        <section id="skills" className="space-y-6">
          <div>
            <span className="font-mono text-xs tracking-widest text-emerald-400">
              05 // ENGINEERING_ARSENAL
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Technical Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group._id} className="bento-card rounded-2xl p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                    {group.category}
                  </h3>
                  <Cpu className="h-4 w-4 text-zinc-600" />
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-emerald-500/40 hover:bg-emerald-500/10"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06 // CONTACT BENTO */}
        <section id="contact" className="space-y-6">
          <div>
            <span className="font-mono text-xs tracking-widest text-emerald-400">
              06 // CONTACT
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Let&apos;s Build Reliable Systems
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="bento-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
              <div className="space-y-5">
                <p className="text-sm leading-relaxed text-zinc-400">
                  Open to Java Backend Developer, Software Engineer, and FinTech platform roles.
                  Drop a message here or reach out directly.
                </p>

                <div className="rounded-xl border border-white/10 bg-[#06080d] p-4">
                  <span className="font-mono text-[10px] tracking-wider text-zinc-500">
                    DIRECT_EMAIL
                  </span>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-sm text-zinc-200">{profile?.email}</span>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-zinc-300 transition hover:border-emerald-500/40 hover:text-white"
                    >
                      {copied ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 font-mono text-xs text-zinc-400">
                <div className="flex items-center gap-4">
                  {profile?.githubUrl && (
                    <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="hover:text-emerald-400">
                      GitHub ↗
                    </a>
                  )}
                  {profile?.linkedinUrl && (
                    <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-cyan-400">
                      LinkedIn ↗
                    </a>
                  )}
                </div>
                <span className="text-[11px] text-emerald-400">● ONLINE</span>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="bento-card space-y-4 rounded-2xl p-6 lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-xs text-zinc-400">NAME</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#05070b] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-emerald-500/60"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-xs text-zinc-400">EMAIL</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#05070b] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-emerald-500/60"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-xs text-zinc-400">MESSAGE</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role or project..."
                  className="w-full rounded-xl border border-white/10 bg-[#05070b] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-emerald-500/60"
                />
              </div>

              {sendStatus && (
                <p
                  className={`text-xs ${
                    sendStatus.type === 'ok' ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {sendStatus.text}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_20px_rgba(16,185,129,0.22)] transition hover:brightness-110 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.07] py-6 text-center font-mono text-xs text-zinc-500">
        © {new Date().getFullYear()} {profile?.name || 'Astik Yadav'} · React · Node.js · MongoDB
      </footer>
    </div>
  );
}
