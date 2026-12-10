import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ExternalLink, LogOut, Plus, Save, Trash2, Upload } from 'lucide-react';
import { api } from '../lib/api';

const TABS = ['Profile', 'Experience', 'Projects', 'Skills', 'Messages'];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('Profile');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  const [profile, setProfile] = useState(null);
  const [experiences, setExperiences] = useState([]);
  const [projects, setProjects] = useState([]);
  const [skillGroups, setSkillGroups] = useState([]);
  const [messages, setMessages] = useState([]);

  // New item drafts
  const [newExp, setNewExp] = useState({
    company: '',
    role: '',
    location: 'Noida, India',
    period: '',
    projectTitle: '',
    summary: '',
    highlightsText: '',
    techStackText: '',
    order: 0,
  });

  const [newProj, setNewProj] = useState({
    title: '',
    category: 'Personal Project',
    tagline: '',
    description: '',
    impact: '',
    techStackText: '',
    githubUrl: '',
    liveUrl: '',
    order: 0,
  });

  const [newSkill, setNewSkill] = useState({
    category: '',
    skillsText: '',
    order: 0,
  });

  const flash = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3000);
  };

  const loadAll = async () => {
    try {
      await api.get('/api/auth/me');
      const [portRes, msgRes] = await Promise.all([
        api.get('/api/portfolio'),
        api.get('/api/admin/messages'),
      ]);
      setProfile(portRes.data.profile);
      setExperiences(portRes.data.experiences || []);
      setProjects(portRes.data.projects || []);
      setSkillGroups(portRes.data.skillGroups || []);
      setMessages(msgRes.data || []);
    } catch {
      localStorage.removeItem('portfolio_admin_token');
      navigate('/admin/login');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const logout = () => {
    localStorage.removeItem('portfolio_admin_token');
    navigate('/admin/login');
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    const res = await api.put('/api/admin/profile', profile);
    setProfile(res.data);
    flash('Profile updated!');
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 720;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.82);
        setProfile((prev) => ({ ...prev, avatarUrl: compressed }));
        flash('Photo ready! Click "Save Profile" to publish.');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const addExperience = async (e) => {
    e.preventDefault();
    const payload = {
      ...newExp,
      highlights: newExp.highlightsText.split('\n').map((s) => s.trim()).filter(Boolean),
      techStack: newExp.techStackText.split(',').map((s) => s.trim()).filter(Boolean),
    };
    const res = await api.post('/api/admin/experiences', payload);
    setExperiences([res.data, ...experiences]);
    setNewExp({
      company: '',
      role: '',
      location: 'Noida, India',
      period: '',
      projectTitle: '',
      summary: '',
      highlightsText: '',
      techStackText: '',
      order: 0,
    });
    flash('Experience added!');
  };

  const deleteExperience = async (id) => {
    await api.delete(`/api/admin/experiences/${id}`);
    setExperiences(experiences.filter((x) => x._id !== id));
    flash('Experience deleted.');
  };

  const addProject = async (e) => {
    e.preventDefault();
    const payload = {
      ...newProj,
      techStack: newProj.techStackText.split(',').map((s) => s.trim()).filter(Boolean),
    };
    const res = await api.post('/api/admin/projects', payload);
    setProjects([res.data, ...projects]);
    setNewProj({
      title: '',
      category: 'Personal Project',
      tagline: '',
      description: '',
      impact: '',
      techStackText: '',
      githubUrl: '',
      liveUrl: '',
      order: 0,
    });
    flash('Project added!');
  };

  const deleteProject = async (id) => {
    await api.delete(`/api/admin/projects/${id}`);
    setProjects(projects.filter((x) => x._id !== id));
    flash('Project deleted.');
  };

  const addSkillGroup = async (e) => {
    e.preventDefault();
    const payload = {
      category: newSkill.category,
      skills: newSkill.skillsText.split(',').map((s) => s.trim()).filter(Boolean),
      order: Number(newSkill.order) || 0,
    };
    const res = await api.post('/api/admin/skills', payload);
    setSkillGroups([...skillGroups, res.data]);
    setNewSkill({ category: '', skillsText: '', order: 0 });
    flash('Skill group added!');
  };

  const deleteSkillGroup = async (id) => {
    await api.delete(`/api/admin/skills/${id}`);
    setSkillGroups(skillGroups.filter((x) => x._id !== id));
    flash('Skill group deleted.');
  };

  const deleteMessage = async (id) => {
    await api.delete(`/api/admin/messages/${id}`);
    setMessages(messages.filter((m) => m._id !== id));
    flash('Message removed.');
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#07090d] font-mono text-sm text-zinc-400">
        Loading Admin CMS...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07090d] bg-grid-subtle text-zinc-100">
      <header className="border-b border-white/10 bg-[#07090d]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div>
            <h1 className="font-display text-lg font-bold text-white">Portfolio Admin CMS</h1>
            <p className="font-mono text-[11px] text-emerald-400">CONNECTED TO MONGODB</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-200 hover:border-emerald-500/40"
            >
              View Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/20"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-xl px-4 py-2 font-mono text-xs transition ${
                  tab === t
                    ? 'bg-emerald-500 font-semibold text-zinc-950'
                    : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white'
                }`}
              >
                {t}
                {t === 'Messages' && messages.length > 0 ? ` (${messages.length})` : ''}
              </button>
            ))}
          </div>
          {notice && (
            <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
              {notice}
            </span>
          )}
        </div>

        {/* PROFILE TAB */}
        {tab === 'Profile' && profile && (
          <form onSubmit={saveProfile} className="bento-card space-y-4 rounded-2xl p-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="NAME" value={profile.name} onChange={(v) => setProfile({ ...profile, name: v })} />
              <Field label="ROLE" value={profile.role} onChange={(v) => setProfile({ ...profile, role: v })} />
              <Field label="LOCATION" value={profile.location} onChange={(v) => setProfile({ ...profile, location: v })} />
              <Field label="EMAIL" value={profile.email} onChange={(v) => setProfile({ ...profile, email: v })} />
              <Field label="STATUS BADGE" value={profile.statusText} onChange={(v) => setProfile({ ...profile, statusText: v })} />
              <Field label="EXPERIENCE YEARS" value={profile.experienceYears} onChange={(v) => setProfile({ ...profile, experienceYears: v })} />
              <Field label="GITHUB URL" value={profile.githubUrl} onChange={(v) => setProfile({ ...profile, githubUrl: v })} />
              <Field label="LINKEDIN URL" value={profile.linkedinUrl} onChange={(v) => setProfile({ ...profile, linkedinUrl: v })} />
              <Field label="RESUME PDF URL" value={profile.resumeUrl} onChange={(v) => setProfile({ ...profile, resumeUrl: v })} />
              <div className="sm:col-span-2">
                <label className="mb-1.5 block font-mono text-xs text-zinc-400">
                  PROFILE PHOTO (Upload or Paste URL)
                </label>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <img
                    src={profile.avatarUrl || '/photo.avif'}
                    alt="Avatar preview"
                    className="h-14 w-14 shrink-0 rounded-xl border border-white/15 object-cover object-top"
                  />
                  <input
                    type="text"
                    placeholder="https://... or /photo.avif"
                    value={profile.avatarUrl || ''}
                    onChange={(e) => setProfile({ ...profile, avatarUrl: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white outline-none focus:border-emerald-500/60"
                  />
                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 font-mono text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20">
                    <Upload className="h-4 w-4" />
                    Upload Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="mb-1 block font-mono text-xs text-zinc-400">HEADLINE</label>
              <input
                value={profile.headline}
                onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white outline-none focus:border-emerald-500/60"
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-xs text-zinc-400">BIO</label>
              <textarea
                rows={4}
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white outline-none focus:border-emerald-500/60"
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-xs text-zinc-400">CURRENT FOCUS (one per line)</label>
              <textarea
                rows={4}
                value={(profile.currentFocus || []).join('\n')}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    currentFocus: e.target.value.split('\n').filter(Boolean),
                  })
                }
                className="w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white outline-none focus:border-emerald-500/60"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400"
            >
              <Save className="h-4 w-4" /> Save Profile
            </button>
          </form>
        )}

        {/* EXPERIENCE TAB */}
        {tab === 'Experience' && (
          <div className="space-y-6">
            <form onSubmit={addExperience} className="bento-card space-y-4 rounded-2xl p-6">
              <h2 className="font-display text-base font-bold text-white">Add Experience</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="COMPANY" required value={newExp.company} onChange={(v) => setNewExp({ ...newExp, company: v })} />
                <Field label="ROLE" required value={newExp.role} onChange={(v) => setNewExp({ ...newExp, role: v })} />
                <Field label="PERIOD" required placeholder="Dec 2025 – Present" value={newExp.period} onChange={(v) => setNewExp({ ...newExp, period: v })} />
                <Field label="LOCATION" value={newExp.location} onChange={(v) => setNewExp({ ...newExp, location: v })} />
                <Field label="PROJECT TITLE" value={newExp.projectTitle} onChange={(v) => setNewExp({ ...newExp, projectTitle: v })} />
                <Field label="TECH STACK (comma separated)" placeholder="Java, Spring Boot, MySQL" value={newExp.techStackText} onChange={(v) => setNewExp({ ...newExp, techStackText: v })} />
              </div>
              <Field label="SUMMARY" value={newExp.summary} onChange={(v) => setNewExp({ ...newExp, summary: v })} />
              <div>
                <label className="mb-1 block font-mono text-xs text-zinc-400">HIGHLIGHTS (one bullet per line)</label>
                <textarea
                  rows={3}
                  value={newExp.highlightsText}
                  onChange={(e) => setNewExp({ ...newExp, highlightsText: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white outline-none focus:border-emerald-500/60"
                />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400">
                <Plus className="h-4 w-4" /> Add Experience
              </button>
            </form>

            <div className="space-y-3">
              {experiences.map((exp) => (
                <div key={exp._id} className="bento-card flex items-start justify-between gap-4 rounded-2xl p-5">
                  <div>
                    <h3 className="font-display font-bold text-white">{exp.company} — {exp.role}</h3>
                    <p className="font-mono text-xs text-emerald-400">{exp.period}</p>
                    <p className="mt-1 text-xs text-zinc-400">{exp.summary}</p>
                  </div>
                  <button
                    onClick={() => deleteExperience(exp._id)}
                    className="rounded-lg border border-rose-500/30 p-2 text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === 'Projects' && (
          <div className="space-y-6">
            <form onSubmit={addProject} className="bento-card space-y-4 rounded-2xl p-6">
              <h2 className="font-display text-base font-bold text-white">Add Project</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="TITLE" required value={newProj.title} onChange={(v) => setNewProj({ ...newProj, title: v })} />
                <Field label="CATEGORY" value={newProj.category} onChange={(v) => setNewProj({ ...newProj, category: v })} />
                <Field label="TAGLINE" value={newProj.tagline} onChange={(v) => setNewProj({ ...newProj, tagline: v })} />
                <Field label="TECH STACK (comma separated)" value={newProj.techStackText} onChange={(v) => setNewProj({ ...newProj, techStackText: v })} />
                <Field label="GITHUB URL" value={newProj.githubUrl} onChange={(v) => setNewProj({ ...newProj, githubUrl: v })} />
                <Field label="LIVE URL" value={newProj.liveUrl} onChange={(v) => setNewProj({ ...newProj, liveUrl: v })} />
              </div>
              <div>
                <label className="mb-1 block font-mono text-xs text-zinc-400">DESCRIPTION</label>
                <textarea
                  rows={3}
                  required
                  value={newProj.description}
                  onChange={(e) => setNewProj({ ...newProj, description: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white outline-none focus:border-emerald-500/60"
                />
              </div>
              <Field label="KEY IMPACT" value={newProj.impact} onChange={(v) => setNewProj({ ...newProj, impact: v })} />
              <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400">
                <Plus className="h-4 w-4" /> Add Project
              </button>
            </form>

            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p._id} className="bento-card flex items-start justify-between gap-4 rounded-2xl p-5">
                  <div>
                    <h3 className="font-display font-bold text-white">{p.title}</h3>
                    <p className="font-mono text-xs text-cyan-400">{p.category}</p>
                    <p className="mt-1 text-xs text-zinc-400">{p.description}</p>
                  </div>
                  <button
                    onClick={() => deleteProject(p._id)}
                    className="rounded-lg border border-rose-500/30 p-2 text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SKILLS TAB */}
        {tab === 'Skills' && (
          <div className="space-y-6">
            <form onSubmit={addSkillGroup} className="bento-card space-y-4 rounded-2xl p-6">
              <h2 className="font-display text-base font-bold text-white">Add Skill Group</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="CATEGORY NAME" required placeholder="Backend & Frameworks" value={newSkill.category} onChange={(v) => setNewSkill({ ...newSkill, category: v })} />
                <Field label="SKILLS (comma separated)" required placeholder="Java, Spring Boot, Redis" value={newSkill.skillsText} onChange={(v) => setNewSkill({ ...newSkill, skillsText: v })} />
              </div>
              <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400">
                <Plus className="h-4 w-4" /> Add Skill Group
              </button>
            </form>

            <div className="space-y-3">
              {skillGroups.map((sg) => (
                <div key={sg._id} className="bento-card flex items-start justify-between gap-4 rounded-2xl p-5">
                  <div>
                    <h3 className="font-mono text-xs uppercase text-emerald-400">{sg.category}</h3>
                    <p className="mt-1 text-sm text-zinc-300">{sg.skills.join(' · ')}</p>
                  </div>
                  <button
                    onClick={() => deleteSkillGroup(sg._id)}
                    className="rounded-lg border border-rose-500/30 p-2 text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MESSAGES TAB */}
        {tab === 'Messages' && (
          <div className="space-y-3">
            {messages.length === 0 ? (
              <div className="bento-card rounded-2xl p-8 text-center font-mono text-xs text-zinc-500">
                No contact messages yet.
              </div>
            ) : (
              messages.map((m) => (
                <div key={m._id} className="bento-card flex items-start justify-between gap-4 rounded-2xl p-5">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{m.name}</span>
                      <span className="font-mono text-xs text-emerald-400">{m.email}</span>
                    </div>
                    <p className="mt-2 text-sm text-zinc-300">{m.message}</p>
                    <p className="mt-2 font-mono text-[11px] text-zinc-500">
                      {new Date(m.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteMessage(m._id)}
                    className="rounded-lg border border-rose-500/30 p-2 text-rose-400 hover:bg-rose-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}

function Field({ label, value, onChange, placeholder = '', required = false }) {
  return (
    <div>
      <label className="mb-1 block font-mono text-xs text-zinc-400">{label}</label>
      <input
        type="text"
        required={required}
        value={value || ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2 text-sm text-white outline-none focus:border-emerald-500/60"
      />
    </div>
  );
}
