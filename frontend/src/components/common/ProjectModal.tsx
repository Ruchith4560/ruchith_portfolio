import React, { useEffect } from 'react';
import { Project } from '../../types/portfolio';
import {
  X,
  ArrowLeft,
  ExternalLink,
  Github,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  Cpu,
  Layers,
} from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const caseStudy = project.caseStudy || {};

  return (
    <div
      className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-xl overflow-y-auto animate-fade-in text-white"
      onClick={onClose}
    >
      {/* Sticky Top Navigation Bar */}
      <div
        className="sticky top-0 z-20 bg-[#080808]/90 backdrop-blur-md border-b border-[#292929] px-4 sm:px-8 h-16 flex items-center justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#111111] border border-[#292929] hover:border-[#F59E0B] text-xs font-medium text-[#A0A0A0] hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} className="text-[#F59E0B]" />
          <span>Back to projects</span>
        </button>

        <span className="hidden sm:block font-display text-base uppercase tracking-wider text-white truncate max-w-md">
          {project.title}
        </span>

        <button
          onClick={onClose}
          aria-label="Close modal"
          className="w-9 h-9 rounded-full bg-[#111111] border border-[#292929] hover:border-[#F59E0B] text-[#A0A0A0] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>
      </div>

      {/* Main Content Container */}
      <div
        className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-14 space-y-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero Header */}
        <div className="space-y-5 pb-8 border-b border-[#292929]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#F59E0B] text-black">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono text-[#F59E0B] bg-[#F59E0B]/10 border border-[#F59E0B]/30">
              Verified Implementation
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-wide text-white leading-tight">
            {project.title}
          </h2>

          {project.subtitle && (
            <p className="text-base sm:text-lg text-[#A0A0A0] font-medium max-w-3xl">
              {project.subtitle}
            </p>
          )}

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-3 pt-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-[#111111] border border-[#292929] hover:border-[#F59E0B] text-white text-xs sm:text-sm font-semibold transition-all"
              >
                <Github size={16} className="text-[#F59E0B]" />
                <span>View Source Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-black text-xs sm:text-sm font-bold transition-all"
              >
                <ExternalLink size={16} />
                <span>Open Live Demo</span>
              </a>
            )}
          </div>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Narrative Sections */}
          <div className="lg:col-span-8 space-y-8">
            <div className="p-6 rounded-2xl bg-[#111111] border border-[#292929] space-y-3">
              <h3 className="flex items-center space-x-2 font-display text-lg uppercase tracking-wider text-[#F59E0B]">
                <Layers size={18} />
                <span>Overview</span>
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {caseStudy.overview || project.shortDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl bg-[#111111] border border-[#292929] space-y-3">
                <h4 className="flex items-center space-x-2 font-display text-base uppercase tracking-wider text-amber-400">
                  <AlertCircle size={17} />
                  <span>Problem Statement</span>
                </h4>
                <p className="text-sm text-[#A0A0A0] leading-relaxed">
                  {caseStudy.problemStatement || 'Eliminating manual bottlenecks and improving real-time operational efficiency.'}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#111111] border border-[#F59E0B]/30 space-y-3">
                <h4 className="flex items-center space-x-2 font-display text-base uppercase tracking-wider text-[#F59E0B]">
                  <Lightbulb size={17} />
                  <span>Proposed Solution</span>
                </h4>
                <p className="text-sm text-[#A0A0A0] leading-relaxed">
                  {caseStudy.solution || 'Engineered a scalable full-stack architecture with async API processing and strict validation.'}
                </p>
              </div>
            </div>

            {caseStudy.keyFeatures && caseStudy.keyFeatures.length > 0 && (
              <div className="p-6 rounded-2xl bg-[#111111] border border-[#292929] space-y-4">
                <h3 className="flex items-center space-x-2 font-display text-lg uppercase tracking-wider text-[#F59E0B]">
                  <CheckCircle2 size={18} />
                  <span>Key Features</span>
                </h3>
                <ul className="space-y-3">
                  {caseStudy.keyFeatures.map((feat, idx) => (
                    <li key={idx} className="flex items-start space-x-3 text-sm text-slate-300">
                      <span className="text-[#F59E0B] font-bold mt-0.5">&#10022;</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(caseStudy.challenges || caseStudy.lessonsLearned) && (
              <div className="p-6 rounded-2xl bg-[#111111] border border-[#292929] space-y-3">
                <h3 className="font-display text-lg uppercase tracking-wider text-white">
                  Technical Challenges &amp; Lessons Learned
                </h3>
                {caseStudy.challenges && (
                  <p className="text-sm text-[#A0A0A0] leading-relaxed">
                    <strong className="text-[#F59E0B]">Challenge: </strong>
                    {caseStudy.challenges}
                  </p>
                )}
                {caseStudy.lessonsLearned && (
                  <p className="text-sm text-[#A0A0A0] leading-relaxed">
                    <strong className="text-[#F59E0B]">Takeaway: </strong>
                    {caseStudy.lessonsLearned}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Right Sticky Metadata Cards */}
          <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="p-6 rounded-2xl bg-[#111111] border border-[#292929] space-y-4">
              <h3 className="font-display text-base uppercase tracking-wider text-white border-b border-[#292929] pb-3">
                Project Info
              </h3>
              <div className="space-y-3 text-xs font-mono">
                <div>
                  <span className="text-[#A0A0A0] block uppercase">Category</span>
                  <span className="text-[#F59E0B] font-semibold">{project.category}</span>
                </div>
                <div>
                  <span className="text-[#A0A0A0] block uppercase">Author</span>
                  <span className="text-white">Ruchith Macha</span>
                </div>
                <div>
                  <span className="text-[#A0A0A0] block uppercase">Architecture</span>
                  <span className="text-slate-300 leading-relaxed block mt-1">
                    {caseStudy.architecture || 'Modular REST API + SPA Frontend'}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#111111] border border-[#292929] space-y-4">
              <h3 className="flex items-center space-x-2 font-display text-base uppercase tracking-wider text-white border-b border-[#292929] pb-3">
                <Cpu size={16} className="text-[#F59E0B]" />
                <span>Tech Stack</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#080808] text-slate-200 border border-[#292929]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
