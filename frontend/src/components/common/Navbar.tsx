import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Menu, X, Shield, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  resumeUrl?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ resumeUrl = '/assets/Ruchith_Macha_Resume.pdf' }) => {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (!isHome) return;
      const sections = ['hero', 'about', 'projects', 'experience', 'skills', 'achievements', 'certifications', 'coding', 'process', 'contact'];
      const scrollPosition = window.scrollY + 130;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (!isHome) {
      window.location.href = `/${href}`;
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white/90 dark:bg-[#080808]/85 backdrop-blur-md border-b border-slate-200 dark:border-[#292929] animate-nav-slide transition-colors">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Left: Brand Wordmark in Anton */}
        <Link
          to="/"
          className="font-display text-xl tracking-[0.04em] uppercase text-slate-900 dark:text-white hover:text-[#F59E0B] dark:hover:text-[#F59E0B] transition-colors shrink-0"
        >
          RUCHITH MACHA
        </Link>

        {/* Center: Clean Horizontal Nav Links (Active in #F59E0B) */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className={`text-sm font-medium tracking-wide transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#F59E0B] font-semibold'
                    : 'text-slate-600 dark:text-[#A0A0A0] hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </nav>

        {/* Right: Utility Controls + Resume */}
        <div className="hidden md:flex items-center space-x-2 shrink-0">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Dark/Light Theme"
            className="p-2 rounded-lg text-slate-600 dark:text-[#A0A0A0] hover:text-[#F59E0B] dark:hover:text-[#F59E0B] hover:bg-slate-100 dark:hover:bg-[#111111] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <Link
            to="/admin"
            title="Admin Console"
            className="p-2 rounded-lg text-slate-600 dark:text-[#A0A0A0] hover:text-[#F59E0B] dark:hover:text-[#F59E0B] hover:bg-slate-100 dark:hover:bg-[#111111] transition-colors"
          >
            <Shield size={17} />
          </Link>

          <a
            href={resumeUrl}
            download="Ruchith_Macha_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 px-3.5 py-1.5 rounded-lg bg-[#111111] dark:bg-[#111111] bg-slate-900 border border-[#292929] hover:border-[#F59E0B] text-white text-xs font-semibold tracking-wide transition-all"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} className="text-[#F59E0B]" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-lg text-slate-600 dark:text-[#A0A0A0] hover:bg-slate-100 dark:hover:bg-[#111111]"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="p-2 rounded-lg text-slate-700 dark:text-white bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-[#292929]"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white dark:bg-[#080808]/95 backdrop-blur-xl border-b border-slate-200 dark:border-[#292929] px-4 py-4 space-y-2 shadow-2xl animate-fade-in">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F59E0B]/15 text-[#F59E0B] font-semibold'
                      : 'text-slate-700 dark:text-[#A0A0A0] hover:text-white hover:bg-[#111111]'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </div>
          <div className="pt-3 border-t border-slate-200 dark:border-[#292929] flex items-center justify-between">
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center space-x-1.5 text-xs text-slate-500 dark:text-[#A0A0A0] hover:text-[#F59E0B]"
            >
              <Shield size={15} />
              <span>Admin Console</span>
            </Link>
            <a
              href={resumeUrl}
              download="Ruchith_Macha_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-1 px-4 py-2 rounded-lg bg-[#F59E0B] text-black text-xs font-bold"
            >
              <span>Resume</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
