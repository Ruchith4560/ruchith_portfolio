import React, { useEffect, useState } from 'react';
import { portfolioApi } from '../services/api';
import {
  Profile,
  Skill,
  Project,
  Experience as ExperienceType,
  Education as EducationType,
  Certification,
  CodingProfile,
} from '../types/portfolio';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { Hero } from '../components/portfolio/Hero';
import { About } from '../components/portfolio/About';
import { Skills } from '../components/portfolio/Skills';
import { Projects } from '../components/portfolio/Projects';
import { Experience } from '../components/portfolio/Experience';
import { Education } from '../components/portfolio/Education';
import { CodingProfiles } from '../components/portfolio/CodingProfiles';
import { ResumeSection } from '../components/portfolio/ResumeSection';
import { Contact } from '../components/portfolio/Contact';
import {
  initialProfile,
  initialSkills,
  initialProjects,
  initialExperiences,
  initialEducation,
  initialCertifications,
  initialCodingProfiles,
} from '../data/initialData';

export const HomePage: React.FC = () => {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [experiences, setExperiences] = useState<ExperienceType[]>(initialExperiences);
  const [education, setEducation] = useState<EducationType[]>(initialEducation);
  const [certifications, setCertifications] = useState<Certification[]>(initialCertifications);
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
          codingData,
        ] = await Promise.all([
          portfolioApi.getProfile(),
          portfolioApi.getSkills(),
          portfolioApi.getProjects(),
          portfolioApi.getExperience(),
          portfolioApi.getEducation(),
          portfolioApi.getCertifications(),
          portfolioApi.getCodingProfiles(),
        ]);

        if (profileData) setProfile(profileData);
        if (skillsData && skillsData.length > 0) setSkills(skillsData);
        if (projectsData && projectsData.length > 0) setProjects(projectsData);
        if (experienceData && experienceData.length > 0) setExperiences(experienceData);
        if (educationData && educationData.length > 0) setEducation(educationData);
        if (certificationsData && certificationsData.length > 0) setCertifications(certificationsData);
        if (codingData && codingData.length > 0) setCodingProfiles(codingData);
      } catch (err) {
        console.warn('Backend offline or initializing; rendered verified fallback state cleanly.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0c] dark:bg-[#0a0a0c] bg-white text-slate-900 dark:text-[#f4f4f7] selection:bg-rose-600 selection:text-white transition-colors duration-300">
      {loading && (
        <div className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-600 via-rose-400 to-rose-600 animate-pulse z-50"></div>
      )}
      <Navbar resumeUrl={profile.resumeUrl} />
      
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Experience experiences={experiences} />
        <Education education={education} certifications={certifications} />
        <CodingProfiles profiles={codingProfiles} />
        <ResumeSection resumeUrl={profile.resumeUrl} />
        <Contact profile={profile} />
      </main>

      <Footer />
    </div>
  );
};
