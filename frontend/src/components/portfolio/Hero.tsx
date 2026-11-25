import React, { useEffect, useRef, useState } from 'react';
import { Profile } from '../../types/portfolio';
import { ArrowDown, ArrowUpRight, Code, Github, Linkedin, Mail, MapPin, Terminal } from 'lucide-react';

interface HeroProps {
  profile: Profile;
}

const ROLES = [
  'Full-Stack Developer',
  'Software Engineer',
  'AI & ML Systems Builder',
];

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Subtle role cycling animation matching #type-role + cursorBlink
  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const speed = isDeleting ? 45 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedRole.length < currentRole.length) {
        setDisplayedRole(currentRole.slice(0, displayedRole.length + 1));
      } else if (!isDeleting && displayedRole.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayedRole.length > 0) {
        setDisplayedRole(currentRole.slice(0, displayedRole.length - 1));
      } else if (isDeleting && displayedRole.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  // Subtle gold/amber particle canvas background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25 - 0.1,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 158, 11, ${p.alpha})`;
        ctx.fill();
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const socialItems = [
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
    { label: 'LinkedIn', href: profile.linkedinUrl, icon: Linkedin },
    { label: 'GitHub', href: profile.githubUrl, icon: Github },
    { label: 'LeetCode', href: profile.leetcodeUrl || 'https://leetcode.com/u/macha_ruchith/', icon: Code },
    { label: 'HackerRank', href: profile.hackerrankUrl || 'https://www.hackerrank.com/profile/24eg105q45', icon: Terminal },
  ];

  const heroStats = [
    { value: '9.05', label: 'CGPA, B.Tech CSE at Anurag University' },
    { value: '19+', label: 'Public repositories on GitHub' },
    { value: '500+', label: 'Members engaged via IEEE CS' },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-10 overflow-hidden bg-white dark:bg-[#080808] text-slate-900 dark:text-white transition-colors"
    >
      {/* Subtle Amber Particle Field */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0 opacity-75"
      />

      {/* Radial Warm Amber Spotlight behind Portrait */}
      <div className="absolute top-[22%] left-1/2 -translate-x-1/2 w-[520px] sm:w-[760px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.18)_0%,rgba(120,53,15,0.08)_42%,transparent_72%)] blur-2xl pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex-1 flex flex-col justify-between">
        
        {/* Top Eyebrow Location Pill & Giant Magazine-Cover Name */}
        <div className="pt-2 sm:pt-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] text-xs font-medium text-slate-600 dark:text-[#A0A0A0] mb-4">
            <MapPin size={13} className="text-[#F59E0B]" />
            <span>Based in Hyderabad, India</span>
          </div>

          {/* Layered Title: Italic Serif + Giant Amber Anton Backdrop */}
          <h1 className="relative flex flex-col leading-none select-none">
            <span className="font-script italic text-2xl sm:text-4xl text-slate-700 dark:text-slate-200 tracking-normal mb-1 z-20">
              Hi I&apos;m <span className="text-slate-900 dark:text-white font-semibold">Macha</span>
            </span>
            <span className="font-display text-[20vw] sm:text-[15.5vw] lg:text-[13.5rem] uppercase tracking-[0.02em] text-[#F59E0B] leading-[0.86] pointer-events-none z-0">
              RUCHITH
            </span>
          </h1>
        </div>

        {/* Asymmetric Foreground Row: Left Copy + Center Floating Portrait + Right Vertical Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end relative z-20 -mt-6 sm:-mt-12 lg:-mt-24">
          
          {/* Left Column: Typing Role, Pitch, 3 CTAs, 5 Social Icons */}
          <div className="lg:col-span-5 space-y-5 order-2 lg:order-1 pb-2">
            {/* Typing Role Subtitle */}
            <div className="flex items-center space-x-2 font-mono text-sm sm:text-base font-semibold text-slate-800 dark:text-white">
              <span className="text-[#F59E0B]">›</span>
              <span>{displayedRole}</span>
              <span className="inline-block w-2 h-5 bg-[#F59E0B] animate-cursor-blink"></span>
            </div>

            {/* Concise 2-Line Pitch */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#A0A0A0] leading-relaxed max-w-md">
              B.Tech CSE undergraduate at <strong className="text-slate-900 dark:text-white">Anurag University</strong> building scalable web apps, high-concurrency Java Spring Boot &amp; FastAPI backends, and applied AI systems.
            </p>

            {/* 3 Primary/Outlined Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="px-5 py-3 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-black font-bold text-xs sm:text-sm tracking-wide transition-all shadow-amber-glow hover:-translate-y-0.5"
              >
                Explore my work
              </a>
              <a
                href="#contact"
                className="px-5 py-3 rounded-lg bg-slate-100 dark:bg-[#111111] border border-slate-300 dark:border-[#292929] hover:border-[#F59E0B] dark:hover:border-[#F59E0B] text-slate-900 dark:text-white font-semibold text-xs sm:text-sm tracking-wide transition-all"
              >
                Let&apos;s connect
              </a>
              <a
                href={profile.resumeUrl || '/assets/Ruchith_Macha_Resume.pdf'}
                download="Ruchith_Macha_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 px-5 py-3 rounded-lg bg-slate-100 dark:bg-[#111111] border border-slate-300 dark:border-[#292929] hover:border-[#F59E0B] dark:hover:border-[#F59E0B] text-slate-900 dark:text-white font-semibold text-xs sm:text-sm tracking-wide transition-all"
              >
                <span>Resume</span>
                <ArrowUpRight size={15} className="text-[#F59E0B]" />
              </a>
            </div>

            {/* 5 Social Icon Buttons */}
            <div className="flex items-center gap-2.5 pt-2">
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
                    className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-[#111111] border border-slate-200 dark:border-[#292929] hover:border-[#F59E0B] dark:hover:border-[#F59E0B] text-slate-600 dark:text-[#A0A0A0] hover:text-[#F59E0B] dark:hover:text-[#F59E0B] flex items-center justify-center transition-all hover:-translate-y-0.5"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Center Column: Floating Portrait Overlapping Giant RUCHITH Watermark */}
          <div className="lg:col-span-4 flex justify-center order-1 lg:order-2">
            <div className="relative w-64 sm:w-72 md:w-80 animate-hero-float">
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-t from-[#F59E0B]/25 via-[#F59E0B]/10 to-transparent blur-xl pointer-events-none"></div>
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-[#292929] shadow-2xl bg-[#111111]">
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                  className="w-full h-[350px] sm:h-[410px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-[#080808]/80 backdrop-blur-md border border-[#292929] flex items-center justify-between">
                  <div>
                    <p className="font-display text-sm tracking-wider text-white uppercase">
                      {profile.fullName}
                    </p>
                    <p className="text-[11px] font-mono text-[#F59E0B]">
                      B.Tech CSE &bull; 2024–2028
                    </p>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" title="Open to Work"></span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Stacked Stats + Scroll Indicator */}
          <div className="lg:col-span-3 flex flex-col justify-between items-start lg:items-end order-3 space-y-6 pb-2">
            <div className="w-full max-w-[240px] space-y-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="pt-3 border-t border-slate-200 dark:border-[#292929]">
                  <p className="font-display text-3xl sm:text-[34px] leading-none text-slate-900 dark:text-white tracking-wide">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#A0A0A0] mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#about"
              className="hidden sm:inline-flex items-center space-x-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 dark:text-[#A0A0A0] hover:text-[#F59E0B] animate-scroll-float"
            >
              <span>SCROLL</span>
              <ArrowDown size={13} className="text-[#F59E0B]" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};
