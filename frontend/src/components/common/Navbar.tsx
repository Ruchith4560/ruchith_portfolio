import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon, Menu, X, Shield } from 'lucide-react';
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
      const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'coding', 'contact'];
      const scrollPosition = window.scrollY + 140;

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
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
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
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand: Clean modern uppercase text logo */}
        <Link
          to="/"
          className="flex items-center space-x-2 group cursor-pointer focus:outline-none"
        >
          <span className="font-display font-extrabold text-base sm:text-lg tracking-widest text-slate-900 dark:text-white uppercase group-hover:text-copper-400 transition-colors">
            RUCHITH MACHA
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-copper-500 animate-pulse"></span>
        </Link>

        {/* Center: Floating Glass Pill Navbar (exact style from reference) */}
        <nav className="hidden md:flex items-center space-x-1 px-4 py-1.5 rounded-full bg-[#161414]/75 dark:bg-[#161414]/75 bg-white/80 backdrop-blur-xl border border-white/10 dark:border-white/10 border-slate-200/80 shadow-2xl">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className={`px-4 py-1.5 text-xs font-sans tracking-wide transition-all rounded-full cursor-pointer ${
                  isActive
                    ? 'text-white bg-white/15 font-semibold shadow-inner'
                    : 'text-slate-400 dark:text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </button>
            );
          })}
        </nav>

        {/* Right Action: Floating Pill Button & Icons */}
        <div className="hidden md:flex items-center space-x-3">
          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* Admin Link */}
          <Link
            to="/admin"
            title="Admin Console"
            className="p-2 rounded-full text-slate-500 hover:text-copper-400 hover:bg-white/10 transition-colors"
          >
            <Shield size={17} />
          </Link>

          {/* "Get in Touch" Pill Button (exact style from reference) */}
          <button
            onClick={() => handleNavClick('#contact')}
            className="px-5 py-2 rounded-full border border-neutral-700/80 hover:border-copper-500/80 text-white dark:text-white text-xs font-sans tracking-wide bg-neutral-900/60 dark:bg-neutral-900/60 hover:bg-copper-600/20 transition-all cursor-pointer shadow-md"
          >
            Get in Touch
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center space-x-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="p-2 rounded-full text-slate-400 hover:text-white bg-neutral-900/60"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full text-slate-400 hover:text-white bg-neutral-900/60 border border-neutral-800"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 mx-auto max-w-sm rounded-2xl bg-[#121111]/95 backdrop-blur-2xl border border-neutral-800 p-4 space-y-2 shadow-2xl animate-fade-in text-center">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.href)}
              className="block w-full py-2.5 text-xs uppercase tracking-wider text-slate-300 hover:text-copper-400 hover:bg-white/5 rounded-lg transition-colors font-medium"
            >
              {link.name}
            </button>
          ))}
          <div className="pt-2 border-t border-neutral-800 flex items-center justify-between">
            <Link
              to="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs text-slate-400 hover:text-copper-400 flex items-center space-x-1"
            >
              <Shield size={14} />
              <span>Admin</span>
            </Link>
            <a
              href={resumeUrl}
              download="Ruchith_Macha_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-1.5 rounded-full bg-copper-600 text-white text-xs font-semibold uppercase"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
