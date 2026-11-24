import React from 'react';
import { Profile } from '../../types/portfolio';
import { Terminal, ShieldCheck, Code2, Rocket, Search, Compass, CheckCircle } from 'lucide-react';

interface AboutProps {
  profile?: Profile;
}

export const About: React.FC<AboutProps> = ({ profile: _profile }) => {
  const processSteps = [
    {
      num: "01",
      title: "Discover & Deconstruct",
      desc: "Analyze problem statements, identify business constraints, and model core domain data flows.",
      icon: Search,
    },
    {
      num: "02",
      title: "Architect & Schema Design",
      desc: "Define strict relational / document schemas, API contracts, and high-concurrency microservice boundaries.",
      icon: Compass,
    },
    {
      num: "03",
      title: "Develop & Optimize",
      desc: "Implement clean, modular code with Java Spring Boot, FastAPI, and React with async performance.",
      icon: Code2,
    },
    {
      num: "04",
      title: "Secure & Verify",
      desc: "Enforce JWT authentication, role-based authorization, input validation, and rigorous edge-case testing.",
      icon: ShieldCheck,
    },
    {
      num: "05",
      title: "Deploy & Scale",
      desc: "Ship with Docker containers, automated cloud health checks, and responsive modern frontends.",
      icon: Rocket,
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#0c0c10] dark:bg-[#0c0c10] bg-slate-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center space-x-2 text-rose-500 font-mono text-xs font-semibold uppercase tracking-widest mb-2">
            <Terminal size={14} />
            <span>01 // Background & Philosophy</span>
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl uppercase tracking-tight text-slate-900 dark:text-white">
            Engineering With Purpose
          </h2>
        </div>

        {/* Two-Column Grid: Biography vs. Editorial Quote Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mb-20">
          
          {/* Biography Card */}
          <div className="lg:col-span-7 p-8 rounded-2xl bg-[#121217] dark:bg-[#121217] bg-white border border-neutral-800/80 dark:border-neutral-800/80 border-slate-200 shadow-xl flex flex-col justify-between">
            <div className="space-y-5">
              <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                Undergraduate Software Engineer & Community Builder
              </h3>
              
              <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I am a Computer Science undergraduate at <strong>Anurag University</strong> (Class of 2028) based in Hyderabad. My engineering journey is driven by a deep fascination with building systems that solve practical, high-impact problems—from healthcare scheduling to financial fraud anomaly detection.
                </p>
                <p>
                  I work across the full software lifecycle. My backend toolkit centers around <strong>Java Spring Boot</strong>, <strong>FastAPI (Python)</strong>, and <strong>Node.js / Express</strong>, while my frontend craft focuses on responsive, accessible interfaces built with <strong>React.js</strong> and <strong>Tailwind CSS</strong>.
                </p>
                <p>
                  As the <strong>Content Specialist & Lead</strong> at IEEE Computer Society AU CEG Student Branch and <strong>Event Coordinator</strong> for Malai Club, I bridge the gap between technical engineering and clear, empathetic human communication.
                </p>
              </div>
            </div>

            {/* Core Values Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 mt-6 border-t border-neutral-800 dark:border-neutral-800 border-slate-200">
              <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
                <CheckCircle size={14} className="text-rose-500" />
                <span>Clean Architecture</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
                <CheckCircle size={14} className="text-rose-500" />
                <span>Type Safety</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
                <CheckCircle size={14} className="text-rose-500" />
                <span>REST & Asynchronous</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
                <CheckCircle size={14} className="text-rose-500" />
                <span>Secure Authentication</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
                <CheckCircle size={14} className="text-rose-500" />
                <span>Database Constraints</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
                <CheckCircle size={14} className="text-rose-500" />
                <span>Product Mindset</span>
              </div>
            </div>
          </div>

          {/* Editorial Quote Card (matching reference image) */}
          <div className="lg:col-span-5 p-8 rounded-2xl bg-gradient-to-br from-rose-950/70 via-[#180a0e] to-black border border-rose-900/40 shadow-2xl flex flex-col justify-between relative overflow-hidden">
            {/* Giant decorative quotation mark */}
            <div className="absolute top-4 right-6 text-8xl font-serif text-rose-500/10 select-none pointer-events-none">
              “
            </div>

            <div className="space-y-6 relative z-10">
              <span className="text-rose-400 font-mono text-xs uppercase tracking-widest font-semibold">
                // Engineering Creed
              </span>
              <blockquote className="font-display text-xl sm:text-2xl font-bold text-white leading-snug tracking-wide">
                "Good software engineering is not just how code looks, but how reliably, scalably, and efficiently it solves real-world challenges."
              </blockquote>
            </div>

            <div className="pt-8 border-t border-rose-900/30 relative z-10 flex items-center justify-between">
              <div>
                <p className="font-script text-3xl text-rose-400 italic">
                  Ruchith
                </p>
                <p className="text-xs font-mono text-slate-400 uppercase tracking-widest mt-1">
                  Ruchith Macha
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-mono text-rose-400/90">Hyderabad, India</p>
                <p className="text-[11px] text-slate-500 font-mono">CSE Undergraduate</p>
              </div>
            </div>
          </div>

        </div>

        {/* Work Process Timeline (inspired by reference image) */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-12">
            <h3 className="font-display font-extrabold text-2xl uppercase tracking-wider text-slate-900 dark:text-white">
              My Engineering Process
            </h3>
            <p className="text-xs sm:text-sm font-mono text-rose-500 uppercase tracking-widest mt-1">
              How I approach building production-grade software
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="p-5 rounded-xl bg-[#121217] dark:bg-[#121217] bg-white border border-neutral-800/70 dark:border-neutral-800/70 border-slate-200 hover:border-rose-700/60 transition-all hover:-translate-y-1 shadow-md group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-black text-rose-500 bg-rose-950/40 px-2 py-1 rounded">
                      {step.num}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-neutral-800/80 flex items-center justify-center text-slate-300 group-hover:text-rose-400 group-hover:bg-rose-950/30 transition-colors">
                      <Icon size={16} />
                    </div>
                  </div>
                  <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-2">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
