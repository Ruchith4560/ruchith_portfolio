import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { portfolioApi } from '../services/api';
import {
  Profile,
  Skill,
  Project,
  Experience as ExperienceType,
  Education as EducationType,
  Certification,
  Achievement,
  CodingProfile,
} from '../types/portfolio';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { Hero } from '../components/portfolio/Hero';
import { About } from '../components/portfolio/About';
import { Skills } from '../components/portfolio/Skills';
import { Projects } from '../components/portfolio/Projects';
import { Experience } from '../components/portfolio/Experience';
import { Achievements } from '../components/portfolio/Achievements';
import { Certifications } from '../components/portfolio/Certifications';
import { CodingProfiles } from '../components/portfolio/CodingProfiles';
import { ProcessAndQuote } from '../components/portfolio/ProcessAndQuote';
import { Contact } from '../components/portfolio/Contact';
import {
  initialProfile,
  initialSkills,
  initialProjects,
  initialExperiences,
  initialEducation,
  initialCertifications,
  initialAchievements,
  initialCodingProfiles,
} from '../data/initialData';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [experiences, setExperiences] = useState<ExperienceType[]>(initialExperiences);
  const [education, setEducation] = useState<EducationType[]>(initialEducation);
  const [certifications, setCertifications] = useState<Certification[]>(initialCertifications);
  const [achievements, setAchievements] = useState<Achievement[]>(initialAchievements);
  const [codingProfiles, setCodingProfiles] = useState<CodingProfile[]>(initialCodingProfiles);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          profileData,
          skillsData,
          projectsData,
          experienceData,
          educationData,
          certificationsData,
          achievementsData,
          codingData,
        ] = await Promise.all([
          portfolioApi.getProfile(),
          portfolioApi.getSkills(),
          portfolioApi.getProjects(),
          portfolioApi.getExperience(),
          portfolioApi.getEducation(),
          portfolioApi.getCertifications(),
          portfolioApi.getAchievements(),
          portfolioApi.getCodingProfiles(),
        ]);

        if (profileData) setProfile(profileData);
        if (skillsData && skillsData.length > 0) setSkills(skillsData);
        if (projectsData && projectsData.length > 0) setProjects(projectsData);
        if (experienceData && experienceData.length > 0) setExperiences(experienceData);
        if (educationData && educationData.length > 0) setEducation(educationData);
        if (certificationsData && certificationsData.length > 0) setCertifications(certificationsData);
        if (achievementsData && achievementsData.length > 0) setAchievements(achievementsData);
        if (codingData && codingData.length > 0) setCodingProfiles(codingData);
      } catch (err) {
        console.warn('Backend offline or initializing; rendered verified fallback state cleanly.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    // Hotkey listener: Ctrl+Shift+E or Cmd+Shift+E to open Portfolio Console
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'E' || e.key === 'e')) {
        e.preventDefault();
        navigate('/admin');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-white dark:bg-[#080808] text-slate-900 dark:text-white selection:bg-[#F59E0B] selection:text-black transition-colors duration-300">
      {loading && (
        <div className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#78350F] via-[#F59E0B] to-[#78350F] animate-pulse z-50"></div>
      )}
      <Navbar resumeUrl={profile.resumeUrl} />
      
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Projects projects={projects} />
        <Experience experiences={experiences} education={education} />
        <Skills skills={skills} />
        <Achievements achievements={achievements} />
        <Certifications certifications={certifications} />
        <CodingProfiles profiles={codingProfiles} />
        <ProcessAndQuote />
        <Contact profile={profile} />
      </main>

      <Footer />
    </div>
  );
};
