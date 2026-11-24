import React, { useEffect } from 'react';
import { Project } from '../../types/portfolio';
import { X, ExternalLink, Github, CheckCircle2, AlertCircle, Lightbulb, Cpu, Layers } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#0f0f13] dark:bg-[#0f0f13] bg-white border border-rose-950/40 dark:border-rose-950/40 border-slate-200 rounded-2xl shadow-2xl overflow-y-auto text-slate-800 dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner */}
        <div className="relative p-6 sm:p-8 bg-gradient-to-r from-rose-950/40 via-neutral-900 to-black dark:from-rose-950/40 dark:via-neutral-900 dark:to-black border-b border-rose-900/30">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-6 right-6 p-2 rounded-full bg-neutral-800/80 text-slate-300 hover:text-white hover:bg-rose-600 transition-all cursor-pointer"
          >
            <X size={20} />
          </button>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-rose-600 text-white">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-mono text-rose-400 bg-rose-950/50 border border-rose-800/40">
              Verified Implementation
            </span>
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-wide">
            {project.title}
          </h2>
          {project.subtitle && (
            <p className="mt-1 text-sm sm:text-base text-rose-400/90 font-medium">
              {project.subtitle}
            </p>
          )}

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-3 mt-6">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <Github size={15} />
                <span>View Source Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold uppercase tracking-wider shadow transition-colors"
              >
                <ExternalLink size={15} />
                <span>Open Live Deployment</span>
              </a>
            )}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Overview */}
          <div>
            <h3 className="flex items-center space-x-2 text-sm font-mono uppercase tracking-widest text-rose-500 font-bold mb-2">
              <Layers size={16} />
              <span>Project Overview</span>
            </h3>
            <p className="text-sm sm:text-base text-slate-300 dark:text-slate-300 text-slate-700 leading-relaxed">
              {caseStudy.overview || project.shortDescription}
            </p>
          </div>

          {/* Problem vs Solution Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-neutral-900/60 dark:bg-neutral-900/60 bg-slate-50 border border-neutral-800 dark:border-neutral-800 border-slate-200">
              <h4 className="flex items-center space-x-2 text-sm font-bold text-amber-500 mb-3">
                <AlertCircle size={17} />
                <span>The Problem Statement</span>
              </h4>
              <p className="text-sm text-slate-400 dark:text-slate-400 text-slate-600 leading-relaxed">
                {caseStudy.problemStatement || "Manual delays, high latency, and lack of real-time visibility caused severe operational bottlenecks."}
              </p>
            </div>
            <div className="p-5 rounded-xl bg-neutral-900/60 dark:bg-neutral-900/60 bg-slate-50 border border-rose-950/40 dark:border-rose-950/40 border-slate-200">
              <h4 className="flex items-center space-x-2 text-sm font-bold text-rose-500 mb-3">
                <Lightbulb size={17} />
                <span>Engineered Solution</span>
              </h4>
              <p className="text-sm text-slate-400 dark:text-slate-400 text-slate-600 leading-relaxed">
                {caseStudy.solution || "Architected an optimized full-stack system with asynchronous APIs, caching, and clean schema constraints."}
              </p>
            </div>
          </div>

          {/* Key Features */}
          {caseStudy.keyFeatures && caseStudy.keyFeatures.length > 0 && (
            <div>
              <h3 className="flex items-center space-x-2 text-sm font-mono uppercase tracking-widest text-rose-500 font-bold mb-3">
                <CheckCircle2 size={16} />
                <span>Key Engineered Features</span>
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {caseStudy.keyFeatures.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start space-x-3 p-3 rounded-lg bg-neutral-900/40 dark:bg-neutral-900/40 bg-slate-50 border border-neutral-800/60"
                  >
                    <span className="text-rose-500 font-bold text-xs mt-0.5">•</span>
                    <span className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 text-slate-700">
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Architecture & Tech Stack */}
          <div>
            <h3 className="flex items-center space-x-2 text-sm font-mono uppercase tracking-widest text-rose-500 font-bold mb-3">
              <Cpu size={16} />
              <span>Architecture & Stack</span>
            </h3>
            {caseStudy.architecture && (
              <p className="text-sm text-slate-300 dark:text-slate-300 text-slate-600 mb-4 leading-relaxed">
                {caseStudy.architecture}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs font-mono font-medium bg-neutral-800/90 dark:bg-neutral-800/90 bg-slate-200 text-rose-400 dark:text-rose-400 text-slate-800 border border-neutral-700/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Challenges & Lessons Learned */}
          {(caseStudy.challenges || caseStudy.lessonsLearned) && (
            <div className="p-5 rounded-xl bg-gradient-to-br from-neutral-900 to-black dark:from-neutral-900 dark:to-black border border-neutral-800">
              <h4 className="text-sm font-bold text-white mb-2 font-display">
                Engineering Challenges & Technical Takeaways
              </h4>
              {caseStudy.challenges && (
                <p className="text-xs sm:text-sm text-slate-400 mb-2">
                  <span className="font-semibold text-rose-400">Challenge: </span>
                  {caseStudy.challenges}
                </p>
              )}
              {caseStudy.lessonsLearned && (
                <p className="text-xs sm:text-sm text-slate-400">
                  <span className="font-semibold text-rose-400">Takeaway: </span>
                  {caseStudy.lessonsLearned}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
