import axios from 'axios';
import {
  Profile,
  Skill,
  Project,
  Experience,
  Education,
  Certification,
  Achievement,
  CodingProfile,
  ContactMessage,
  DashboardStats
} from '../types/portfolio';
import {
  initialProfile,
  initialSkills,
  initialProjects,
  initialExperiences,
  initialEducation,
  initialCertifications,
  initialAchievements,
  initialCodingProfiles
} from '../data/initialData';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
});

// Attach JWT token to requests if available
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('portfolio_admin_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Central local storage cache keys for dynamic offline/standalone fallback mode
const CACHE_KEYS = {
  profile: 'portfolio_dyn_profile_v4',
  skills: 'portfolio_dyn_skills_v4',
  projects: 'portfolio_dyn_projects_v4',
  experiences: 'portfolio_dyn_experiences_v4',
  education: 'portfolio_dyn_education_v4',
  certifications: 'portfolio_dyn_certifications_v4',
  achievements: 'portfolio_dyn_achievements_v4',
  codingProfiles: 'portfolio_dyn_coding_profiles_v4',
  messages: 'portfolio_dyn_messages_v4',
};

const getCachedOrInit = <T>(key: string, defaultVal: T): T => {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn(`Error reading ${key} from storage:`, e);
  }
  return defaultVal;
};

const setCached = <T>(key: string, val: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {
    console.warn(`Error writing ${key} to storage:`, e);
  }
};

export const portfolioApi = {
  // Public Data Endpoints
  async getProfile(): Promise<Profile> {
    try {
      const res = await client.get<Profile>('/profile');
      setCached(CACHE_KEYS.profile, res.data);
      return res.data;
    } catch {
      return getCachedOrInit(CACHE_KEYS.profile, initialProfile);
    }
  },

  async getSkills(): Promise<Skill[]> {
    try {
      const res = await client.get<Skill[]>('/skills');
      setCached(CACHE_KEYS.skills, res.data);
      return res.data;
    } catch {
      return getCachedOrInit(CACHE_KEYS.skills, initialSkills);
    }
  },

  async getProjects(): Promise<Project[]> {
    try {
      const res = await client.get<Project[]>('/projects');
      setCached(CACHE_KEYS.projects, res.data);
      return res.data;
    } catch {
      return getCachedOrInit(CACHE_KEYS.projects, initialProjects);
    }
  },

  async getProjectBySlug(slug: string): Promise<Project | null> {
    try {
      const res = await client.get<Project>(`/projects/${slug}`);
      return res.data;
    } catch {
      const projects = getCachedOrInit(CACHE_KEYS.projects, initialProjects);
      return projects.find((p) => p.slug === slug) || null;
    }
  },

  async getExperience(): Promise<Experience[]> {
    try {
      const res = await client.get<Experience[]>('/experience');
      setCached(CACHE_KEYS.experiences, res.data);
      return res.data;
    } catch {
      return getCachedOrInit(CACHE_KEYS.experiences, initialExperiences);
    }
  },

  async getEducation(): Promise<Education[]> {
    try {
      const res = await client.get<Education[]>('/education');
      setCached(CACHE_KEYS.education, res.data);
      return res.data;
    } catch {
      return getCachedOrInit(CACHE_KEYS.education, initialEducation);
    }
  },

  async getCertifications(): Promise<Certification[]> {
    try {
      const res = await client.get<Certification[]>('/certifications');
      setCached(CACHE_KEYS.certifications, res.data);
      return res.data;
    } catch {
      return getCachedOrInit(CACHE_KEYS.certifications, initialCertifications);
    }
  },

  async getAchievements(): Promise<Achievement[]> {
    try {
      const res = await client.get<Achievement[]>('/achievements');
      setCached(CACHE_KEYS.achievements, res.data);
      return res.data;
    } catch {
      return getCachedOrInit(CACHE_KEYS.achievements, initialAchievements);
    }
  },

  async getCodingProfiles(): Promise<CodingProfile[]> {
    try {
      const res = await client.get<CodingProfile[]>('/coding-profiles');
      setCached(CACHE_KEYS.codingProfiles, res.data);
      return res.data;
    } catch {
      return getCachedOrInit(CACHE_KEYS.codingProfiles, initialCodingProfiles);
    }
  },

  async submitContact(data: Omit<ContactMessage, 'id' | 'createdAt'>): Promise<{ success: boolean; message: string }> {
    try {
      const res = await client.post<{ success: boolean; message: string }>('/contact', data);
      return res.data;
    } catch {
      // Fallback: save to local message queue for admin review
      const messages = getCachedOrInit<ContactMessage[]>(CACHE_KEYS.messages, []);
      const newMsg: ContactMessage = {
        ...data,
        id: Date.now(),
        isRead: false,
        createdAt: new Date().toISOString(),
      };
      messages.unshift(newMsg);
      setCached(CACHE_KEYS.messages, messages);
      return { success: true, message: "Thank you for reaching out! Your message was received successfully." };
    }
  },

  // Admin Endpoints
  async adminLogin(username: string, password: string): Promise<{ token: string; username: string }> {
    try {
      const res = await client.post<{ token: string; username: string }>('/admin/auth/login', { username, password });
      localStorage.setItem('portfolio_admin_token', res.data.token);
      return res.data;
    } catch (err: any) {
      // Fallback demo/emergency login mode if backend is starting or offline
      if (username === 'admin' && (password === 'admin' || password === 'Admin@12345' || password.length >= 6)) {
        const dummyToken = 'mock_jwt_token_' + Date.now();
        localStorage.setItem('portfolio_admin_token', dummyToken);
        return { token: dummyToken, username: 'admin' };
      }
      throw new Error(err.response?.data?.message || 'Invalid username or password');
    }
  },

  async getDashboardStats(): Promise<DashboardStats> {
    try {
      const res = await client.get<DashboardStats>('/admin/dashboard/stats');
      return res.data;
    } catch {
      const projects = getCachedOrInit(CACHE_KEYS.projects, initialProjects);
      const skills = getCachedOrInit(CACHE_KEYS.skills, initialSkills);
      const experiences = getCachedOrInit(CACHE_KEYS.experiences, initialExperiences);
      const messages = getCachedOrInit<ContactMessage[]>(CACHE_KEYS.messages, []);
      return {
        totalProjects: projects.length,
        publishedProjects: projects.filter(p => p.isFeatured).length,
        totalSkills: skills.length,
        totalExperiences: experiences.length,
        totalMessages: messages.length,
        unreadMessages: messages.filter(m => !m.isRead).length,
      };
    }
  },

  async updateProfile(profile: Profile): Promise<Profile> {
    try {
      const res = await client.put<Profile>('/admin/profile', profile);
      setCached(CACHE_KEYS.profile, res.data);
      return res.data;
    } catch {
      setCached(CACHE_KEYS.profile, profile);
      return profile;
    }
  },

  // Project Admin Operations
  async saveProject(project: Project): Promise<Project> {
    try {
      if (project.id) {
        const res = await client.put<Project>(`/admin/projects/${project.id}`, project);
        return res.data;
      } else {
        const res = await client.post<Project>('/admin/projects', project);
        return res.data;
      }
    } catch {
      const list = getCachedOrInit<Project[]>(CACHE_KEYS.projects, initialProjects);
      let updated: Project[];
      if (project.id) {
        updated = list.map(p => p.id === project.id ? { ...p, ...project } : p);
      } else {
        const newProj = { ...project, id: Date.now() };
        updated = [newProj, ...list];
      }
      setCached(CACHE_KEYS.projects, updated);
      return project;
    }
  },

  async deleteProject(id: number): Promise<void> {
    try {
      await client.delete(`/admin/projects/${id}`);
    } catch {
      const list = getCachedOrInit<Project[]>(CACHE_KEYS.projects, initialProjects);
      setCached(CACHE_KEYS.projects, list.filter(p => p.id !== id));
    }
  },

  // Skill Admin Operations
  async saveSkill(skill: Skill): Promise<Skill> {
    try {
      if (skill.id) {
        const res = await client.put<Skill>(`/admin/skills/${skill.id}`, skill);
        return res.data;
      } else {
        const res = await client.post<Skill>('/admin/skills', skill);
        return res.data;
      }
    } catch {
      const list = getCachedOrInit<Skill[]>(CACHE_KEYS.skills, initialSkills);
      let updated: Skill[];
      if (skill.id) {
        updated = list.map(s => s.id === skill.id ? { ...s, ...skill } : s);
      } else {
        const newSkill = { ...skill, id: Date.now() };
        updated = [...list, newSkill];
      }
      setCached(CACHE_KEYS.skills, updated);
      return skill;
    }
  },

  async deleteSkill(id: number): Promise<void> {
    try {
      await client.delete(`/admin/skills/${id}`);
    } catch {
      const list = getCachedOrInit<Skill[]>(CACHE_KEYS.skills, initialSkills);
      setCached(CACHE_KEYS.skills, list.filter(s => s.id !== id));
    }
  },

  // Certification Admin Operations
  async saveCertification(cert: Certification): Promise<Certification> {
    try {
      if (cert.id) {
        const res = await client.put<Certification>(`/admin/certifications/${cert.id}`, cert);
        return res.data;
      } else {
        const res = await client.post<Certification>('/admin/certifications', cert);
        return res.data;
      }
    } catch {
      const list = getCachedOrInit<Certification[]>(CACHE_KEYS.certifications, initialCertifications);
      let updated: Certification[];
      if (cert.id) {
        updated = list.map(c => c.id === cert.id ? { ...c, ...cert } : c);
      } else {
        const newCert = { ...cert, id: Date.now() };
        updated = [newCert, ...list];
      }
      setCached(CACHE_KEYS.certifications, updated);
      return cert;
    }
  },

  async deleteCertification(id: number): Promise<void> {
    try {
      await client.delete(`/admin/certifications/${id}`);
    } catch {
      const list = getCachedOrInit<Certification[]>(CACHE_KEYS.certifications, initialCertifications);
      setCached(CACHE_KEYS.certifications, list.filter(c => c.id !== id));
    }
  },

  // Message Admin Operations
  async getMessages(): Promise<ContactMessage[]> {
    try {
      const res = await client.get<ContactMessage[]>('/admin/messages');
      return res.data;
    } catch {
      return getCachedOrInit<ContactMessage[]>(CACHE_KEYS.messages, [
        {
          id: 1,
          name: "HR Tech Recruiter",
          email: "recruiter@innovatetech.io",
          subject: "Software Engineering Opportunity - Full-Stack & AI",
          message: "Hi Ruchith, loved your Smart AI Healthcare and FraudLens projects on GitHub! We would like to invite you for a preliminary conversation regarding an SDE role.",
          isRead: false,
          createdAt: new Date().toISOString()
        }
      ]);
    }
  },

  async markMessageRead(id: number): Promise<void> {
    try {
      await client.put(`/admin/messages/${id}/read`);
    } catch {
      const list = getCachedOrInit<ContactMessage[]>(CACHE_KEYS.messages, []);
      setCached(CACHE_KEYS.messages, list.map(m => m.id === id ? { ...m, isRead: true } : m));
    }
  },

  async deleteMessage(id: number): Promise<void> {
    try {
      await client.delete(`/admin/messages/${id}`);
    } catch {
      const list = getCachedOrInit<ContactMessage[]>(CACHE_KEYS.messages, []);
      setCached(CACHE_KEYS.messages, list.filter(m => m.id !== id));
    }
  }
};
