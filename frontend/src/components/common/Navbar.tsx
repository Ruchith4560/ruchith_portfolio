import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Menu, X, FileDown, Shield } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  resumeUrl?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ resumeUrl = '/assets/Ruchith_Macha_Resume.pdf' }) => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      if (!isHome) return;
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'coding', 'contact'];
      const scrollPosition = window.scrollY + 120;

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
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Coding', href: '#coding' },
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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0a0c]/90 dark:bg-[#0a0a0c]/90 bg-white/90 backdrop-blur-md border-b border-rose-950/30 dark:border-rose-950/40 border-slate-200 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo / Monogram */}
          <Link
            to="/"
            className="flex items-center space-x-3 group cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-rose-600 to-rose-900 flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-rose-600/30 group-hover:scale-105 transition-all">
              RM
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-wider text-slate-900 dark:text-white group-hover:text-rose-600 transition-colors">
                RUCHITH MACHA
              </span>
              <span className="text-xs text-rose-600 dark:text-rose-500 font-mono tracking-widest uppercase">
                Software Engineer
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className={`px-3 py-1.5 text-xs lg:text-sm font-medium tracking-wide uppercase transition-all rounded-md cursor-pointer ${
                    isActive
                      ? 'text-rose-600 dark:text-rose-500 bg-rose-500/10 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-neutral-800/60'
                  }`}
                >
                  {link.name}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle Dark and Light Mode"
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-800 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Admin Portal Shortcut */}
            <Link
              to="/admin"
              title="Admin Dashboard"
              className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-neutral-800 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
            >
              <Shield size={18} />
            </Link>

            {/* Resume Button */}
            <a
              href={resumeUrl}
              download="Ruchith_Macha_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs lg:text-sm font-semibold tracking-wider uppercase shadow-md shadow-rose-900/30 hover:shadow-rose-600/40 hover:-translate-y-0.5 transition-all"
            >
              <FileDown size={16} />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Dark/Light Mode"
              className="p-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-800"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-800"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c0c10] dark:bg-[#0c0c10] bg-white border-b border-rose-950/40 dark:border-rose-950/40 border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-2xl animate-fade-in">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-left px-3 py-2 text-sm font-medium uppercase tracking-wider text-slate-700 dark:text-slate-200 hover:text-rose-500 hover:bg-rose-950/20 rounded-md transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-200 dark:border-neutral-800 flex items-center justify-between">
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-wider text-slate-500 hover:text-rose-500 py-2"
            >
              <Shield size={16} />
              <span>Admin Portal</span>
            </Link>
            <a
              href={resumeUrl}
              download="Ruchith_Macha_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold uppercase shadow"
            >
              <FileDown size={14} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
