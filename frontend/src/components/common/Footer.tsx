import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Code, Github, Linkedin, Mail, Terminal, Bot } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialItems = [
    { label: 'Email', href: 'mailto:macharuchith1@gmail.com', icon: Mail },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ruchith-macha-504704327/', icon: Linkedin },
    { label: 'GitHub', href: 'https://github.com/Ruchith4560', icon: Github },
    { label: 'LeetCode', href: 'https://leetcode.com/u/macha_ruchith/', icon: Code },
    { label: 'HackerRank', href: 'https://www.hackerrank.com/profile/24eg105q45', icon: Terminal },
  ];

  return (
    <footer className="bg-white dark:bg-[#080808] text-slate-600 dark:text-[#A0A0A0] border-t border-slate-200 dark:border-[#292929] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left: Copyright & Agent Indicator */}
        <div className="flex items-center space-x-3">
          <p className="text-xs sm:text-sm font-medium">
            &copy; {currentYear} <span className="text-slate-900 dark:text-white font-semibold">Ruchith Macha</span>
          </p>
          <span className="text-slate-300 dark:text-[#292929]">•</span>
          <Link
            to="/admin"
            title="Portfolio Manager & Agent Console (Ctrl+Shift+E)"
            className="inline-flex items-center space-x-1 text-[11px] font-mono text-slate-500 dark:text-[#777777] hover:text-[#F59E0B] transition-colors"
          >
            <Bot size={13} className="text-[#F59E0B]" />
            <span>Agent Active</span>
          </Link>
        </div>

        {/* Center: 5 Rounded-Square Social Icons */}
        <div className="flex items-center gap-2.5">
          {socialItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.label === 'Email' ? undefined : '_blank'}
                rel={item.label === 'Email' ? undefined : 'noreferrer'}
                title={item.label}
                aria-label={item.label}
                className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B] text-slate-600 dark:text-[#A0A0A0] hover:text-[#F59E0B] flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <Icon size={16} />
              </a>
            );
          })}
        </div>

        {/* Right: Back to top */}
        <button
          onClick={scrollToTop}
          className="inline-flex items-center space-x-1.5 text-xs sm:text-sm font-mono uppercase tracking-wider text-slate-700 dark:text-white hover:text-[#F59E0B] transition-colors group cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp size={15} className="text-[#F59E0B] group-hover:-translate-y-1 transition-transform" />
        </button>

      </div>
    </footer>
  );
};
