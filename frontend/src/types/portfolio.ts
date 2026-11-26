export interface Profile {
  id?: number;
  fullName: string;
  headline: string;
  bio: string;
  aboutDetails?: string[];
  avatarUrl: string;
  email: string;
  phone: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  leetcodeUrl?: string;
  hackerrankUrl?: string;
  resumeUrl?: string;
  yearsOfExperienceText?: string;
  projectsCompletedText?: string;
  communityMembersText?: string;
}

export interface SkillCategory {
  id?: number;
  name: string;
  displayOrder: number;
}

export interface Skill {
  id?: number;
  categoryId?: number;
  categoryName?: string;
  name: string;
  level?: string;
  iconName?: string;
  isFeatured?: boolean;
}

export interface ProjectCaseStudy {
  overview?: string;
  problemStatement?: string;
  solution?: string;
  keyFeatures?: string[];
  architecture?: string;
  challenges?: string;
  lessonsLearned?: string;
}

export interface Project {
  id?: number;
  slug: string;
  title: string;
  subtitle?: string;
  shortDescription: string;
  category: 'Full Stack' | 'AI/ML' | 'Backend' | 'Frontend' | 'Other';
  technologies: string[];
  imageUrl?: string;
  githubUrl?: string;
  liveUrl?: string;
  isFeatured: boolean;
  displayOrder: number;
  caseStudy?: ProjectCaseStudy;
}

export interface Experience {
  id?: number;
  role: string;
  organization: string;
  type: 'Leadership' | 'Internship' | 'Practical Work' | 'Full-Time';
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  location?: string;
  description: string[];
  technologies?: string[];
}

export interface Education {
  id?: number;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  grade?: string;
  activities?: string[];
  coursework?: string[];
}

export interface Certification {
  id?: number;
  title: string;
  issuingOrganization: string;
  issueDate: string;
  credentialUrl?: string;
  credentialId?: string;
  imageUrl?: string;
  badge?: string;
  category?: string;
}

export interface AchievementMedia {
  url: string;
  caption: string;
}

export interface Achievement {
  id: number;
  badge: string;
  title: string;
  organization: string;
  date: string;
  summary: string;
  highlights: string[];
  tags: string[];
  postUrl?: string;
  images: AchievementMedia[];
}

export interface CodingProfileStats {
  solved?: number;
  easy?: number;
  medium?: number;
  hard?: number;
  ranking?: string | number;
  stars?: number;
  points?: number;
  topBadge?: string;
  repos?: number;
}

export interface CodingProfile {
  platform: 'LeetCode' | 'HackerRank' | 'GitHub' | 'CodeChef';
  username: string;
  profileUrl: string;
  headline: string;
  badge?: string;
  stats?: CodingProfileStats;
}

export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead?: boolean;
  createdAt?: string;
}

export interface DashboardStats {
  totalProjects: number;
  publishedProjects: number;
  totalSkills: number;
  totalExperiences: number;
  totalMessages: number;
  unreadMessages: number;
}
