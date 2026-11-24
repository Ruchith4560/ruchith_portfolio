import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Code } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#070709] dark:bg-[#070709] bg-slate-900 text-slate-400 border-t border-rose-950/40 dark:border-rose-950/40 border-slate-800 transition-colors">
      {/* Decorative top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-rose-600 to-transparent opacity-60"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-600 to-rose-900 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-rose-900/40">
                RM
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xl text-white tracking-wider">
                  RUCHITH MACHA
                </h3>
                <p className="text-xs font-mono text-rose-500 uppercase tracking-widest">
                  Full-Stack Software Engineer
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Undergraduate software engineer at Anurag University specializing in robust full-stack architectures, Java Spring Boot microservices, asynchronous FastAPI endpoints, and real-time AI solutions.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a
                href="https://github.com/Ruchith4560"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-neutral-800/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-rose-600 transition-all"
                title="GitHub"
              >
                <Github size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/ruchith-macha"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-neutral-800/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-rose-600 transition-all"
                title="LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                href="https://leetcode.com/u/macha_ruchith/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-neutral-800/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-rose-600 transition-all"
                title="LeetCode"
              >
                <Code size={17} />
              </a>
              <a
                href="mailto:macharuchith1@gmail.com"
                className="w-9 h-9 rounded-full bg-neutral-800/80 flex items-center justify-center text-slate-300 hover:text-white hover:bg-rose-600 transition-all"
                title="Email Me"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-rose-500 font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-rose-400 transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-rose-400 transition-colors">
                  Technical Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-rose-400 transition-colors">
                  Featured Projects
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-rose-400 transition-colors">
                  Experience & Leadership
                </a>
              </li>
              <li>
                <a href="#education" className="hover:text-rose-400 transition-colors">
                  Education & Honors
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Contact & Status */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-rose-500 font-semibold">
              Status & Location
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-slate-200">Open for SDE Internships & Roles</span>
              </div>
              <p className="text-xs text-slate-400">Hyderabad, Telangana, India</p>
              <p className="text-xs font-mono text-slate-300">macharuchith1@gmail.com</p>
              <div className="pt-2">
                <button
                  onClick={scrollToTop}
                  className="inline-flex items-center space-x-2 text-xs font-mono text-rose-400 hover:text-rose-300 transition-colors group cursor-pointer"
                >
                  <span>Back to top</span>
                  <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <p>© {currentYear} Ruchith Macha. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Crafted with clean code & engineering precision</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
