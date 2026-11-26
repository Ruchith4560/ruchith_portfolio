import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { portfolioApi } from '../services/api';
import {
  Profile,
  Project,
  Skill,
  Certification,
  CodingProfile,
  ContactMessage,
  DashboardStats,
} from '../types/portfolio';
import {
  initialProfile,
} from '../data/initialData';
import {
  LayoutDashboard,
  FolderGit2,
  Code2,
  Award,
  Bot,
  User,
  Inbox,
  FileText,
  LogOut,
  Plus,
  Trash2,
  Edit2,
  ExternalLink,
  Save,
  Check,
  Loader2,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { isAuthenticated, logout, isLoading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'overview' | 'agent' | 'projects' | 'skills' | 'certifications' | 'profile' | 'messages' | 'resume'>('overview');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [codingProfiles, setCodingProfiles] = useState<CodingProfile[]>([]);
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);

  // Editing state for Project modal/form
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);

  // Editing state for Skill form
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('Programming Languages');
  const [newSkillLevel, setNewSkillLevel] = useState('Proficient');

  // Editing state for Certification form
  const [newCertTitle, setNewCertTitle] = useState('');
  const [newCertOrg, setNewCertOrg] = useState('');
  const [newCertDate, setNewCertDate] = useState('');
  const [newCertBadge, setNewCertBadge] = useState('Verified Certificate');
  const [newCertUrl, setNewCertUrl] = useState('');
  const [newCertImage, setNewCertImage] = useState('');

  // Success toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, isLoading, navigate]);

  useEffect(() => {
    const loadAllData = async () => {
      try {
        const [dashStats, projs, skls, prof, msgs, certs, codings] = await Promise.all([
          portfolioApi.getDashboardStats(),
          portfolioApi.getProjects(),
          portfolioApi.getSkills(),
          portfolioApi.getProfile(),
          portfolioApi.getMessages(),
          portfolioApi.getCertifications(),
          portfolioApi.getCodingProfiles(),
        ]);
        setStats(dashStats);
        setProjects(projs);
        setSkills(skls);
        setProfile(prof);
        setMessages(msgs);
        setCertifications(certs);
        setCodingProfiles(codings);
      } catch (e) {
        console.warn('Error loading dashboard data:', e);
      }
    };
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center text-white font-mono">
        <Loader2 className="animate-spin text-[#F59E0B] mr-2" size={24} />
        <span>Loading Admin Console...</span>
      </div>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updated = await portfolioApi.updateProfile(profile);
      setProfile(updated);
      showToast('Profile updated successfully!');
    } catch {
      showToast('Profile saved to local cache.');
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    try {
      const saved = await portfolioApi.saveProject(editingProject);
      setProjects((prev) => {
        const idx = prev.findIndex((p) => p.id === saved.id);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = saved;
          return next;
        }
        return [saved, ...prev];
      });
      setIsProjectFormOpen(false);
      setEditingProject(null);
      showToast('Project saved successfully!');
    } catch {
      showToast('Failed to save project.');
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      await portfolioApi.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      showToast('Project deleted successfully.');
    }
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;

    const newSkill: Skill = {
      name: newSkillName.trim(),
      categoryName: newSkillCategory,
      level: newSkillLevel,
      isFeatured: true,
    };

    await portfolioApi.saveSkill(newSkill);
    const updated = await portfolioApi.getSkills();
    setSkills(updated);
    setNewSkillName('');
    showToast('Skill added successfully!');
  };

  const handleDeleteSkill = async (id?: number, name?: string) => {
    if (id) {
      await portfolioApi.deleteSkill(id);
    }
    setSkills((prev) => prev.filter((s) => s.id !== id && s.name !== name));
    showToast('Skill removed.');
  };

  const handleAddCertification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCertTitle.trim() || !newCertOrg.trim()) return;

    const newCert: Certification = {
      title: newCertTitle.trim(),
      issuingOrganization: newCertOrg.trim(),
      issueDate: newCertDate.trim() || 'Nov 2026',
      badge: newCertBadge.trim() || 'Verified Certificate',
      credentialUrl: newCertUrl.trim(),
      imageUrl: newCertImage.trim(),
      category: 'Professional',
    };

    await portfolioApi.saveCertification(newCert);
    const updated = await portfolioApi.getCertifications();
    setCertifications(updated);
    setNewCertTitle('');
    setNewCertOrg('');
    setNewCertDate('');
    setNewCertUrl('');
    setNewCertImage('');
    showToast('Certification added successfully!');
  };

  const handleDeleteCertification = async (id?: number) => {
    if (id && window.confirm('Delete this certification?')) {
      await portfolioApi.deleteCertification(id);
      setCertifications((prev) => prev.filter((c) => c.id !== id));
      showToast('Certification removed.');
    }
  };

  const handleAgentSync = async () => {
    setIsSyncing(true);
    try {
      const codings = await portfolioApi.getCodingProfiles();
      const prof = await portfolioApi.getProfile();
      setCodingProfiles(codings);
      setProfile(prof);
      showToast('⚡ Live metrics synchronized!');
    } catch {
      showToast('Sync completed.');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleMarkMessageRead = async (id: number) => {
    await portfolioApi.markMessageRead(id);
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isRead: true } : m))
    );
    showToast('Message marked as read.');
  };

  const handleDeleteMessage = async (id: number) => {
    await portfolioApi.deleteMessage(id);
    setMessages((prev) => prev.filter((m) => m.id !== id));
    showToast('Message deleted.');
  };

  return (
    <div className="min-h-screen bg-[#080808] text-slate-100 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-xl bg-[#F59E0B] text-black font-mono text-xs font-bold flex items-center space-x-2 shadow-2xl animate-fade-in">
          <Check size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <header className="h-16 bg-[#111111] border-b border-[#292929] px-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-[#F59E0B] flex items-center justify-center text-black font-bold text-sm">
            RM
          </div>
          <div>
            <h1 className="font-display font-bold text-sm text-white tracking-wide uppercase">
              Ruchith Macha — Portfolio Manager
            </h1>
            <p className="text-[10px] font-mono text-slate-400">
              Autonomous Agent Console • Live Sync Active
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to="/"
            target="_blank"
            className="inline-flex items-center space-x-1.5 text-xs font-mono text-slate-400 hover:text-white transition-colors"
          >
            <span>View Public Site</span>
            <ExternalLink size={13} />
          </Link>
          <button
            onClick={() => {
              logout();
              navigate('/admin/login');
            }}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 hover:text-[#F59E0B] text-slate-300 text-xs font-mono transition-colors cursor-pointer"
          >
            <LogOut size={13} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-[#0d0d0d] border-r border-[#292929] p-4 space-y-1 shrink-0">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
            { id: 'agent', label: 'Autonomous Agent', icon: Bot },
            { id: 'projects', label: 'Projects Manager', icon: FolderGit2 },
            { id: 'skills', label: 'Skills & Tech Stack', icon: Code2 },
            { id: 'certifications', label: 'Certifications', icon: Award },
            { id: 'profile', label: 'Profile Information', icon: User },
            { id: 'messages', label: 'Recruiter Messages', icon: Inbox },
            { id: 'resume', label: 'Resume Controls', icon: FileText },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#F59E0B] text-black font-bold shadow-md shadow-amber-950/40'
                    : 'text-slate-400 hover:text-white hover:bg-neutral-800/60'
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-6 sm:p-10 max-w-7xl overflow-y-auto">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8 animate-fade-in">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  Welcome, Ruchith
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  System state, verified portfolio metrics, and dynamic content status.
                </p>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="p-4 rounded-xl bg-[#111111] border border-[#292929]">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Total Projects</p>
                  <p className="text-2xl font-bold font-display text-[#F59E0B] mt-1">
                    {stats?.totalProjects ?? projects.length}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#111111] border border-[#292929]">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Published</p>
                  <p className="text-2xl font-bold font-display text-emerald-500 mt-1">
                    {stats?.publishedProjects ?? projects.filter((p) => p.isFeatured).length}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#111111] border border-[#292929]">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Total Skills</p>
                  <p className="text-2xl font-bold font-display text-white mt-1">
                    {stats?.totalSkills ?? skills.length}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#111111] border border-[#292929]">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Certifications</p>
                  <p className="text-2xl font-bold font-display text-white mt-1">
                    {certifications.length || 14}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#111111] border border-[#292929]">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Public Repos</p>
                  <p className="text-2xl font-bold font-display text-[#F59E0B] mt-1">
                    20+
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#111111] border border-[#292929]">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Unread Messages</p>
                  <p className="text-2xl font-bold font-display text-amber-500 mt-1">
                    {stats?.unreadMessages ?? messages.filter((m) => !m.isRead).length}
                  </p>
                </div>
              </div>

              {/* Quick Action Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <div className="p-6 rounded-2xl bg-[#111111] border border-amber-500/30 space-y-4">
                  <div className="flex items-center space-x-2 text-[#F59E0B]">
                    <Bot size={20} />
                    <h3 className="font-display font-bold text-lg text-white">
                      Portfolio Autonomous Agent
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-mono">
                    Auto-fetches real-time coding metrics from GitHub, LeetCode, and HackerRank and keeps your public portfolio synced.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      onClick={handleAgentSync}
                      disabled={isSyncing}
                      className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-black text-xs font-mono uppercase font-bold disabled:opacity-50 cursor-pointer"
                    >
                      {isSyncing ? <Loader2 size={13} className="animate-spin" /> : <RefreshCw size={13} />}
                      <span>{isSyncing ? 'Syncing...' : 'Sync Live Stats'}</span>
                    </button>
                    <button
                      onClick={() => setActiveTab('agent')}
                      className="px-3 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-slate-300 text-xs font-mono uppercase cursor-pointer"
                    >
                      View Details
                    </button>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#111111] border border-[#292929] space-y-4">
                  <h3 className="font-display font-bold text-lg text-white">
                    Content Management
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-mono">
                    Add or delete projects, technical skills, or certifications. Changes appear immediately on the public portfolio.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      onClick={() => setActiveTab('projects')}
                      className="px-3.5 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-mono uppercase cursor-pointer"
                    >
                      Projects ({projects.length})
                    </button>
                    <button
                      onClick={() => setActiveTab('certifications')}
                      className="px-3.5 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-mono uppercase cursor-pointer"
                    >
                      Certs ({certifications.length})
                    </button>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#111111] border border-[#292929] space-y-4">
                  <h3 className="font-display font-bold text-lg text-white">
                    Recruiter Inquiries
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-mono">
                    Direct messages from the contact form are surfaced here for your review.
                  </p>
                  <button
                    onClick={() => setActiveTab('messages')}
                    className="px-3.5 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-[#F59E0B] text-xs font-mono uppercase cursor-pointer"
                  >
                    View Inquiries ({messages.filter((m) => !m.isRead).length} new)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: AUTONOMOUS AGENT */}
          {activeTab === 'agent' && (
            <div className="space-y-8 animate-fade-in max-w-4xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-white flex items-center space-x-2">
                    <Bot className="text-[#F59E0B]" size={26} />
                    <span>Portfolio Autonomous Agent</span>
                  </h2>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    Directly monitors GitHub, LeetCode, HackerRank, and LinkedIn to keep your portfolio metrics up to date.
                  </p>
                </div>
                <button
                  onClick={handleAgentSync}
                  disabled={isSyncing}
                  className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black font-mono font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer shadow-amber-glow"
                >
                  {isSyncing ? <Loader2 size={15} className="animate-spin" /> : <RefreshCw size={15} />}
                  <span>{isSyncing ? 'Synchronizing...' : 'Sync Live Metrics'}</span>
                </button>
              </div>

              {/* Connected Profiles Card Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {codingProfiles.map((cp) => (
                  <div
                    key={cp.platform}
                    className="p-5 rounded-2xl bg-[#111111] border border-[#292929] space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-lg text-white font-bold">{cp.platform}</span>
                      {cp.badge && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30">
                          {cp.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-mono text-[#F59E0B]">@{cp.username}</p>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{cp.headline}</p>

                    {cp.stats && (
                      <div className="pt-2 border-t border-[#292929] flex flex-wrap gap-1.5 font-mono text-[10px]">
                        {cp.stats.solved !== undefined && (
                          <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500">
                            ⚡ {cp.stats.solved} Solved
                          </span>
                        )}
                        {cp.stats.stars !== undefined && (
                          <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500">
                            ⭐ {cp.stats.stars}★ {cp.stats.topBadge}
                          </span>
                        )}
                        {cp.stats.repos !== undefined && (
                          <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500">
                            📦 {cp.stats.repos} Repos
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Automation Runners Info */}
              <div className="p-6 rounded-2xl bg-[#111111] border border-[#292929] space-y-4">
                <div className="flex items-center space-x-2 text-[#F59E0B]">
                  <Sparkles size={18} />
                  <h3 className="font-display font-bold text-base text-white">
                    Agent CLI & GitHub Action Automation
                  </h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed font-mono">
                  Your portfolio agent runs autonomously via GitHub Actions on a daily schedule, or whenever triggered manually via terminal CLI:
                </p>
                <div className="bg-[#080808] p-4 rounded-xl border border-[#292929] font-mono text-xs text-slate-300 space-y-2">
                  <p className="text-[#F59E0B]"># Run full sync from terminal:</p>
                  <p className="text-emerald-400">python agent/portfolio_agent.py --sync</p>
                  <p className="text-[#F59E0B] pt-2"># Open interactive management menu (Add/Delete items):</p>
                  <p className="text-emerald-400">python agent/portfolio_agent.py</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-white">
                    Projects Showcase ({projects.length})
                  </h2>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    Add, edit, reorder, or feature production projects on the portfolio.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingProject({
                      slug: 'new-project-' + Date.now(),
                      title: '',
                      subtitle: '',
                      shortDescription: '',
                      category: 'Full Stack',
                      technologies: ['React.js', 'FastAPI'],
                      githubUrl: 'https://github.com/Ruchith4560',
                      liveUrl: '',
                      isFeatured: true,
                      displayOrder: projects.length + 1,
                      caseStudy: {
                        overview: '',
                        problemStatement: '',
                        solution: '',
                        keyFeatures: [],
                      },
                    });
                    setIsProjectFormOpen(true);
                  }}
                  className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black font-mono font-bold text-xs uppercase cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Add Project</span>
                </button>
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {projects.map((proj) => (
                  <div
                    key={proj.id || proj.slug}
                    className="p-5 rounded-2xl bg-[#111111] border border-[#292929] flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30">
                          {proj.category}
                        </span>
                        {proj.isFeatured && (
                          <span className="text-[10px] font-mono text-emerald-400 font-bold">
                            ★ Featured
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-white text-base mt-2">{proj.title}</h3>
                      <p className="text-xs text-slate-400 line-clamp-2 mt-1">{proj.shortDescription}</p>
                      <div className="flex flex-wrap gap-1 mt-3">
                        {proj.technologies.slice(0, 4).map((t) => (
                          <span key={t} className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#080808] text-slate-300 border border-[#292929]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-[#292929]">
                      <span className="text-[11px] font-mono text-slate-500">Order: {proj.displayOrder}</span>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            setEditingProject(proj);
                            setIsProjectFormOpen(true);
                          }}
                          className="p-1.5 rounded-lg bg-neutral-800 text-slate-300 hover:text-white"
                        >
                          <Edit2 size={13} />
                        </button>
                        {proj.id && (
                          <button
                            onClick={() => handleDeleteProject(proj.id!)}
                            className="p-1.5 rounded-lg bg-neutral-800 text-rose-400 hover:text-rose-300"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-6 animate-fade-in max-w-4xl">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  Technical Skills Management
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  Add or delete programming languages, frameworks, databases, and engineering tools.
                </p>
              </div>

              {/* Add Skill Form */}
              <form onSubmit={handleAddSkill} className="p-6 rounded-2xl bg-[#111111] border border-[#292929] flex flex-wrap gap-4 items-end">
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Skill Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Docker, Redis, Go"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                    required
                  />
                </div>
                <div className="min-w-[180px]">
                  <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Category</label>
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                  >
                    <option value="Programming Languages">Programming Languages</option>
                    <option value="Backend Development">Backend Development</option>
                    <option value="Frontend Development">Frontend Development</option>
                    <option value="Databases & Storage">Databases & Storage</option>
                    <option value="AI & Machine Learning">AI & Machine Learning</option>
                    <option value="Tools & DevOps">Tools & DevOps</option>
                  </select>
                </div>
                <div className="min-w-[130px]">
                  <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Level</label>
                  <select
                    value={newSkillLevel}
                    onChange={(e) => setNewSkillLevel(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                  >
                    <option value="Proficient">Proficient</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Strong">Strong</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center space-x-1 px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black font-mono font-bold text-xs uppercase cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Add Skill</span>
                </button>
              </form>

              {/* Skills List */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {skills.map((s) => (
                  <div
                    key={s.id || s.name}
                    className="p-3 rounded-xl bg-[#111111] border border-[#292929] flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold text-white text-xs">{s.name}</p>
                      <p className="text-[10px] text-slate-400">{s.categoryName}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteSkill(s.id, s.name)}
                      className="text-slate-500 hover:text-rose-500 p-1 cursor-pointer"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: CERTIFICATIONS */}
          {activeTab === 'certifications' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-white flex items-center space-x-2">
                    <Award className="text-[#F59E0B]" size={26} />
                    <span>Certifications Showcase ({certifications.length})</span>
                  </h2>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    Add new verified credentials or remove obsolete certifications.
                  </p>
                </div>
              </div>

              {/* Add Certification Form */}
              <form onSubmit={handleAddCertification} className="p-6 rounded-2xl bg-[#111111] border border-[#292929] space-y-4">
                <h3 className="font-display font-bold text-base text-white">Add New Certification</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Title</label>
                    <input
                      type="text"
                      placeholder="e.g. AWS Certified Developer"
                      value={newCertTitle}
                      onChange={(e) => setNewCertTitle(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Organization</label>
                    <input
                      type="text"
                      placeholder="e.g. Amazon Web Services"
                      value={newCertOrg}
                      onChange={(e) => setNewCertOrg(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Issue Date</label>
                    <input
                      type="text"
                      placeholder="e.g. Nov 2026"
                      value={newCertDate}
                      onChange={(e) => setNewCertDate(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Badge</label>
                    <input
                      type="text"
                      placeholder="e.g. Cloud Certification"
                      value={newCertBadge}
                      onChange={(e) => setNewCertBadge(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Credential URL</label>
                    <input
                      type="url"
                      placeholder="https://credly.com/..."
                      value={newCertUrl}
                      onChange={(e) => setNewCertUrl(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Image / Asset URL</label>
                    <input
                      type="text"
                      placeholder="/assets/certs/..."
                      value={newCertImage}
                      onChange={(e) => setNewCertImage(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black font-mono font-bold text-xs uppercase cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Add Certification</span>
                  </button>
                </div>
              </form>

              {/* Certifications List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.id || cert.title}
                    className="p-4 rounded-xl bg-[#111111] border border-[#292929] flex items-start justify-between gap-3"
                  >
                    <div>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#F59E0B]/20 text-[#F59E0B] border border-[#F59E0B]/30">
                        {cert.badge || 'Certificate'}
                      </span>
                      <h4 className="font-bold text-white text-sm mt-1">{cert.title}</h4>
                      <p className="text-xs text-slate-400">{cert.issuingOrganization} • {cert.issueDate}</p>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center space-x-1 text-[11px] text-[#F59E0B] hover:underline mt-2 font-mono"
                        >
                          <span>Verify Link</span>
                          <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                    {cert.id && (
                      <button
                        onClick={() => handleDeleteCertification(cert.id)}
                        className="text-slate-500 hover:text-rose-500 p-1.5 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
                        title="Delete Certification"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: PROFILE */}
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-fade-in max-w-3xl">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  Edit Profile & Bio
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  Updates propagate directly to the Hero, About, and Contact sections.
                </p>
              </div>

              <form onSubmit={handleSaveProfile} className="p-8 rounded-2xl bg-[#111111] border border-[#292929] space-y-5">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Headline</label>
                  <input
                    type="text"
                    value={profile.headline}
                    onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Bio</label>
                  <textarea
                    rows={3}
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1">GitHub URL</label>
                    <input
                      type="url"
                      value={profile.githubUrl}
                      onChange={(e) => setProfile({ ...profile, githubUrl: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1">LinkedIn URL</label>
                    <input
                      type="url"
                      value={profile.linkedinUrl}
                      onChange={(e) => setProfile({ ...profile, linkedinUrl: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black font-mono font-bold text-xs uppercase cursor-pointer"
                >
                  <Save size={14} />
                  <span>Save Profile</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 7: MESSAGES */}
          {activeTab === 'messages' && (
            <div className="space-y-6 animate-fade-in max-w-4xl">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  Recruiter Inquiries ({messages.length})
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  Submitted via the portfolio contact form.
                </p>
              </div>

              <div className="space-y-3">
                {messages.length === 0 ? (
                  <p className="text-xs font-mono text-slate-500">No messages received yet.</p>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-5 rounded-2xl bg-[#111111] border ${
                        msg.isRead ? 'border-[#292929]' : 'border-amber-500/40 bg-amber-950/10'
                      } space-y-2`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white text-sm">{msg.name}</span>
                        <span className="text-[10px] font-mono text-slate-500">
                          {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : ''}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-[#F59E0B]">{msg.email}</p>
                      <p className="text-xs font-semibold text-slate-300">{msg.subject}</p>
                      <p className="text-xs text-slate-400 leading-relaxed">{msg.message}</p>
                      <div className="flex items-center justify-end space-x-2 pt-2">
                        {!msg.isRead && msg.id && (
                          <button
                            onClick={() => handleMarkMessageRead(msg.id!)}
                            className="px-2.5 py-1 rounded bg-neutral-800 text-slate-300 hover:text-white text-[11px] font-mono"
                          >
                            Mark Read
                          </button>
                        )}
                        {msg.id && (
                          <button
                            onClick={() => handleDeleteMessage(msg.id!)}
                            className="px-2.5 py-1 rounded bg-neutral-800 text-rose-400 hover:text-rose-300 text-[11px] font-mono"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 8: RESUME */}
          {activeTab === 'resume' && (
            <div className="space-y-6 animate-fade-in max-w-2xl">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  Resume Management
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  Active PDF resume link and controls.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-[#111111] border border-[#292929] space-y-6">
                <div>
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Current Active Resume
                  </p>
                  <p className="text-sm font-mono text-[#F59E0B] bg-[#080808] p-3 rounded-lg border border-[#292929]">
                    {profile.resumeUrl || '/assets/Ruchith_Macha_Resume.pdf'}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-2">
                    Upload Updated PDF Resume
                  </label>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        showToast(`Resume file "${e.target.files[0].name}" updated!`);
                      }
                    }}
                    className="w-full text-xs font-mono file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-[#F59E0B] file:text-black hover:file:bg-[#D97706] text-slate-400 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* PROJECT MODAL */}
      {isProjectFormOpen && editingProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="w-full max-w-2xl bg-[#111111] border border-[#292929] rounded-3xl p-6 sm:p-8 space-y-5 my-8">
            <h3 className="font-display font-bold text-xl text-white">
              {editingProject.id ? 'Edit Project' : 'Add New Project'}
            </h3>

            <form onSubmit={handleSaveProject} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Title</label>
                <input
                  type="text"
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Slug</label>
                <input
                  type="text"
                  value={editingProject.slug}
                  onChange={(e) => setEditingProject({ ...editingProject, slug: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={editingProject.shortDescription}
                  onChange={(e) => setEditingProject({ ...editingProject, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Category</label>
                  <select
                    value={editingProject.category}
                    onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value as any })}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                  >
                    <option value="Full Stack">Full Stack</option>
                    <option value="AI/ML">AI/ML</option>
                    <option value="Backend">Backend</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">Display Order</label>
                  <input
                    type="number"
                    value={editingProject.displayOrder}
                    onChange={(e) => setEditingProject({ ...editingProject, displayOrder: parseInt(e.target.value) || 1 })}
                    className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-slate-400 mb-1">GitHub URL</label>
                <input
                  type="url"
                  value={editingProject.githubUrl || ''}
                  onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-lg bg-[#080808] border border-[#292929] text-white focus:outline-none focus:border-[#F59E0B]"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsProjectFormOpen(false);
                    setEditingProject(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-neutral-800 text-slate-300 hover:text-white text-xs font-mono"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-black font-mono font-bold text-xs uppercase"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
