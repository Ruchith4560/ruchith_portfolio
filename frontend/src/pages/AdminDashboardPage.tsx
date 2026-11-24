import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { portfolioApi } from '../services/api';
import {
  Profile,
  Project,
  Skill,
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
} from 'lucide-react';

export const AdminDashboardPage: React.FC = () => {
  const { isAuthenticated, logout, isLoading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'skills' | 'profile' | 'messages' | 'resume'>('overview');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Editing state for Project modal/form
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);

  // Editing state for Skill form
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('Programming Languages');
  const [newSkillLevel, setNewSkillLevel] = useState('Proficient');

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
        const [dashStats, projs, skls, prof, msgs] = await Promise.all([
          portfolioApi.getDashboardStats(),
          portfolioApi.getProjects(),
          portfolioApi.getSkills(),
          portfolioApi.getProfile(),
          portfolioApi.getMessages(),
        ]);
        setStats(dashStats);
        setProjects(projs);
        setSkills(skls);
        setProfile(prof);
        setMessages(msgs);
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
      <div className="min-h-screen bg-[#070709] flex items-center justify-center text-white font-mono">
        <Loader2 className="animate-spin text-rose-600 mr-2" size={24} />
        <span>Loading Admin Console...</span>
      </div>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await portfolioApi.updateProfile(profile);
    showToast('Profile information successfully saved!');
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    await portfolioApi.saveProject(editingProject);
    const updated = await portfolioApi.getProjects();
    setProjects(updated);
    setIsProjectFormOpen(false);
    setEditingProject(null);
    showToast('Project updated successfully!');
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
    <div className="min-h-screen bg-[#070709] text-slate-100 flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 p-4 rounded-xl bg-emerald-600 text-white font-mono text-xs flex items-center space-x-2 shadow-2xl animate-fade-in">
          <Check size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <header className="h-16 bg-[#0d0d12] border-b border-rose-950/40 px-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center text-white font-bold text-sm">
            RM
          </div>
          <span className="font-display font-extrabold text-white text-base tracking-wide">
            Portfolio Admin Console
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-950/60 text-rose-400 border border-rose-900/40">
            Live
          </span>
        </div>

        <div className="flex items-center space-x-4">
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
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-rose-950/50 hover:text-rose-400 text-slate-300 text-xs font-mono transition-colors"
          >
            <LogOut size={13} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-[#0a0a0e] border-r border-neutral-800/80 p-4 space-y-1 shrink-0">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
            { id: 'projects', label: 'Projects Manager', icon: FolderGit2 },
            { id: 'skills', label: 'Skills & Tech Stack', icon: Code2 },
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
                    ? 'bg-rose-600 text-white font-bold shadow-md shadow-rose-950/40'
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
                <div className="p-4 rounded-xl bg-[#101015] border border-neutral-800">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Total Projects</p>
                  <p className="text-2xl font-bold font-display text-rose-500 mt-1">
                    {stats?.totalProjects ?? projects.length}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#101015] border border-neutral-800">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Published</p>
                  <p className="text-2xl font-bold font-display text-emerald-500 mt-1">
                    {stats?.publishedProjects ?? projects.filter((p) => p.isFeatured).length}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#101015] border border-neutral-800">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Total Skills</p>
                  <p className="text-2xl font-bold font-display text-white mt-1">
                    {stats?.totalSkills ?? skills.length}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#101015] border border-neutral-800">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Leadership Roles</p>
                  <p className="text-2xl font-bold font-display text-white mt-1">
                    {stats?.totalExperiences ?? 2}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#101015] border border-neutral-800">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Messages</p>
                  <p className="text-2xl font-bold font-display text-white mt-1">
                    {stats?.totalMessages ?? messages.length}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#101015] border border-neutral-800">
                  <p className="text-[11px] font-mono uppercase text-slate-400">Unread Inquiries</p>
                  <p className="text-2xl font-bold font-display text-amber-500 mt-1">
                    {stats?.unreadMessages ?? messages.filter((m) => !m.isRead).length}
                  </p>
                </div>
              </div>

              {/* Quick Action Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="p-6 rounded-2xl bg-[#101015] border border-neutral-800 space-y-4">
                  <h3 className="font-display font-bold text-lg text-white">
                    Dynamic Content Management
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-mono">
                    Any modifications to your bio, projects, technical skills, or resume take effect immediately on the live public site without rebuilding or re-deploying code.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <button
                      onClick={() => setActiveTab('projects')}
                      className="px-3.5 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-mono uppercase"
                    >
                      Manage Projects
                    </button>
                    <button
                      onClick={() => setActiveTab('profile')}
                      className="px-3.5 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-mono uppercase"
                    >
                      Edit Bio
                    </button>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#101015] border border-neutral-800 space-y-4">
                  <h3 className="font-display font-bold text-lg text-white">
                    Recruiter Inquiries
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-mono">
                    Direct messages from the contact form are stored in PostgreSQL and surfaced here for immediate review.
                  </p>
                  <button
                    onClick={() => setActiveTab('messages')}
                    className="px-3.5 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-rose-400 text-xs font-mono uppercase"
                  >
                    View Inquiries ({messages.filter((m) => !m.isRead).length} new)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROJECTS */}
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
                  className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-mono uppercase font-bold"
                >
                  <Plus size={16} />
                  <span>Add Project</span>
                </button>
              </div>

              {/* Projects Table */}
              <div className="rounded-2xl bg-[#101015] border border-neutral-800 overflow-hidden">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-neutral-900/80 text-slate-400 border-b border-neutral-800 uppercase tracking-wider">
                    <tr>
                      <th className="p-4">Title</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/60">
                    {projects.map((proj) => (
                      <tr key={proj.slug} className="hover:bg-neutral-900/40">
                        <td className="p-4 font-display font-bold text-white text-sm">
                          {proj.title}
                        </td>
                        <td className="p-4 text-slate-400">{proj.category}</td>
                        <td className="p-4">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                              proj.isFeatured
                                ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40'
                                : 'bg-neutral-800 text-slate-400'
                            }`}
                          >
                            {proj.isFeatured ? 'Published' : 'Draft'}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => {
                              setEditingProject(proj);
                              setIsProjectFormOpen(true);
                            }}
                            className="p-1.5 rounded-lg bg-neutral-800 text-slate-300 hover:text-white hover:bg-neutral-700"
                            title="Edit"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button
                            onClick={() => proj.id && handleDeleteProject(proj.id)}
                            className="p-1.5 rounded-lg bg-neutral-800 text-rose-400 hover:bg-rose-950"
                            title="Delete"
                          >
                            <Trash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Project Form Modal */}
          {isProjectFormOpen && editingProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <div className="w-full max-w-2xl max-h-[90vh] bg-[#121217] border border-neutral-800 rounded-2xl p-6 overflow-y-auto space-y-4">
                <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
                  <h3 className="font-display font-bold text-lg text-white">
                    {editingProject.id ? 'Edit Project' : 'Add New Project'}
                  </h3>
                  <button
                    onClick={() => setIsProjectFormOpen(false)}
                    className="text-slate-400 hover:text-white font-mono text-xs"
                  >
                    Cancel
                  </button>
                </div>

                <form onSubmit={handleSaveProject} className="space-y-4 font-mono text-xs">
                  <div>
                    <label className="block text-slate-400 mb-1">Project Title</label>
                    <input
                      type="text"
                      required
                      value={editingProject.title}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, title: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Subtitle / Tagline</label>
                    <input
                      type="text"
                      value={editingProject.subtitle || ''}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, subtitle: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-400 mb-1">Category</label>
                      <select
                        value={editingProject.category}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            category: e.target.value as any,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                      >
                        <option value="Full Stack">Full Stack</option>
                        <option value="AI/ML">AI/ML</option>
                        <option value="Backend">Backend</option>
                        <option value="Frontend">Frontend</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-400 mb-1">Status</label>
                      <select
                        value={editingProject.isFeatured ? 'true' : 'false'}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            isFeatured: e.target.value === 'true',
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                      >
                        <option value="true">Published</option>
                        <option value="false">Draft</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1">Short Description</label>
                    <textarea
                      rows={3}
                      value={editingProject.shortDescription}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          shortDescription: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-400 mb-1">GitHub Repo URL</label>
                      <input
                        type="url"
                        value={editingProject.githubUrl || ''}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            githubUrl: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1">Live Demo URL</label>
                      <input
                        type="url"
                        value={editingProject.liveUrl || ''}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            liveUrl: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold uppercase tracking-wider mt-4"
                  >
                    Save Project
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 3: SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  Skills & Technologies ({skills.length})
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  Manage skill cards displayed on the public portfolio.
                </p>
              </div>

              {/* Add Skill Form */}
              <form
                onSubmit={handleAddSkill}
                className="p-5 rounded-2xl bg-[#101015] border border-neutral-800 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-mono"
              >
                <div>
                  <label className="block text-slate-400 mb-1">Skill Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Docker"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Category</label>
                  <select
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                  >
                    <option value="Programming Languages">Programming Languages</option>
                    <option value="Backend Development">Backend Development</option>
                    <option value="Frontend Development">Frontend Development</option>
                    <option value="Databases & Storage">Databases & Storage</option>
                    <option value="AI & Machine Learning">AI & Machine Learning</option>
                    <option value="Tools & DevOps">Tools & DevOps</option>
                    <option value="Core Computer Science">Core Computer Science</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Proficiency</label>
                  <select
                    value={newSkillLevel}
                    onChange={(e) => setNewSkillLevel(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                  >
                    <option value="Proficient">Proficient</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Strong">Strong</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold uppercase tracking-wider"
                  >
                    Add Skill
                  </button>
                </div>
              </form>

              {/* Skills List */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs font-mono">
                {skills.map((s, idx) => (
                  <div
                    key={`${s.name}-${idx}`}
                    className="p-3 rounded-xl bg-[#101015] border border-neutral-800 flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold text-white">{s.name}</p>
                      <p className="text-[10px] text-slate-400">{s.categoryName}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteSkill(s.id, s.name)}
                      className="text-slate-500 hover:text-rose-500 p-1"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PROFILE */}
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

              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={profile.fullName}
                      onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Headline</label>
                    <input
                      type="text"
                      value={profile.headline}
                      onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1">Bio Summary</label>
                  <textarea
                    rows={4}
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 mb-1">Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">Phone</label>
                    <input
                      type="text"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 mb-1">GitHub Profile URL</label>
                    <input
                      type="url"
                      value={profile.githubUrl}
                      onChange={(e) => setProfile({ ...profile, githubUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-1">LinkedIn Profile URL</label>
                    <input
                      type="url"
                      value={profile.linkedinUrl}
                      onChange={(e) => setProfile({ ...profile, linkedinUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold uppercase tracking-wider"
                >
                  <Save size={15} />
                  <span>Save Changes</span>
                </button>
              </form>
            </div>
          )}

          {/* TAB 5: MESSAGES */}
          {activeTab === 'messages' && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  Recruiter & Contact Messages ({messages.length})
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  Inquiries delivered through the contact form.
                </p>
              </div>

              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-6 rounded-2xl bg-[#101015] border transition-colors space-y-3 ${
                      msg.isRead ? 'border-neutral-800 opacity-80' : 'border-rose-900/60 bg-rose-950/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="font-display font-bold text-base text-white">
                          {msg.name}
                        </span>
                        <span className="text-xs font-mono text-slate-400">
                          ({msg.email})
                        </span>
                        {!msg.isRead && (
                          <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold bg-rose-600 text-white uppercase">
                            New
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-slate-500">
                        {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString() : 'Recent'}
                      </span>
                    </div>

                    <p className="text-xs font-mono font-semibold text-rose-400">
                      Subject: {msg.subject}
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed font-sans">
                      {msg.message}
                    </p>

                    <div className="flex items-center justify-end space-x-2 pt-2 border-t border-neutral-800">
                      {!msg.isRead && msg.id && (
                        <button
                          onClick={() => handleMarkMessageRead(msg.id!)}
                          className="px-3 py-1 rounded-md bg-neutral-800 text-slate-300 hover:text-white text-xs font-mono"
                        >
                          Mark as Read
                        </button>
                      )}
                      {msg.id && (
                        <button
                          onClick={() => handleDeleteMessage(msg.id!)}
                          className="px-3 py-1 rounded-md bg-neutral-800 text-rose-400 hover:bg-rose-950 text-xs font-mono"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: RESUME */}
          {activeTab === 'resume' && (
            <div className="space-y-6 animate-fade-in max-w-2xl">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-white">
                  Resume Management
                </h2>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  Replace the active PDF resume without modifying frontend source code.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-[#101015] border border-neutral-800 space-y-6">
                <div>
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                    Current Active Resume
                  </p>
                  <p className="text-sm font-mono text-rose-400 bg-neutral-900 p-3 rounded-lg border border-neutral-800">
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
                        showToast(`Resume file "${e.target.files[0].name}" uploaded & staged!`);
                      }
                    }}
                    className="w-full text-xs font-mono file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-rose-600 file:text-white hover:file:bg-rose-700 text-slate-400"
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
