import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Download, 
  Sparkles, 
  Mail 
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenHireMe: () => void;
  onDownloadResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenHireMe, onDownloadResume }) => {
  const [textIndex, setTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = isDeleting ? 40 : 80;

  useEffect(() => {
    const targetString = PERSONAL_INFO.subtitles[textIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        setCurrentText(targetString.substring(0, currentText.length + 1));
        if (currentText.length === targetString.length) {
          setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        // Deleting backward
        setCurrentText(targetString.substring(0, currentText.length - 1));
        if (currentText.length === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % PERSONAL_INFO.subtitles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, textIndex]);

  const scrollToWork = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen pt-24 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background glowing gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-violet-600/20 via-indigo-500/15 to-cyan-400/20 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-violet-600/10 rounded-full blur-[90px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bio & Calls to Action */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-emerald-500/30 text-xs font-mono text-emerald-400 shadow-sm shadow-emerald-500/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{PERSONAL_INFO.status}</span>
            </div>

            {/* Main Greeting and Name */}
            <div className="space-y-2">
              <p className="text-sm sm:text-base font-mono text-cyan-400 tracking-wide uppercase">
                Hello World &bull; Welcome to my portfolio
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">
                  {PERSONAL_INFO.name}
                </span>
              </h1>
            </div>

            {/* Animated Typing Role */}
            <div className="h-10 flex items-center">
              <div className="flex items-center gap-2 font-mono text-lg sm:text-2xl text-slate-200">
                <span className="text-violet-400">&gt;</span>
                <span className="text-cyan-300 font-semibold">{currentText}</span>
                <span className="inline-block w-2.5 h-6 bg-cyan-400 animate-pulse" />
              </div>
            </div>

            {/* Subtitle / Intro */}
            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Buttons Group */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <button
                onClick={scrollToWork}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-lg shadow-violet-500/25 hover:shadow-cyan-500/35 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer w-full sm:w-auto"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onDownloadResume}
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-semibold text-sm border border-white/10 hover:border-violet-500/40 shadow-sm hover:-translate-y-0.5 transition-all duration-300 cursor-pointer w-full sm:w-auto"
              >
                <Download className="w-4 h-4 text-violet-400" />
                <span>Download Resume</span>
              </button>

              <button
                onClick={onOpenHireMe}
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/40 hover:bg-slate-800/60 text-slate-300 hover:text-cyan-300 font-medium text-sm border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-200 cursor-pointer w-full sm:w-auto"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Let's Connect</span>
              </button>
            </div>

            {/* Social links & quick contacts */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10 w-full">
              <span className="text-xs font-mono uppercase text-slate-400 tracking-wider">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-800/80 hover:bg-violet-950/60 border border-white/10 hover:border-violet-500/50 text-slate-300 hover:text-white transition-all duration-200"
                  aria-label="GitHub Profile"
                  title="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-800/80 hover:bg-cyan-950/60 border border-white/10 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 transition-all duration-200"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-white/10 hover:border-white/30 text-slate-300 hover:text-white transition-all duration-200"
                  aria-label="Send Email"
                  title="Send Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
              <span className="text-xs text-slate-400 hidden sm:inline ml-auto font-mono">
                Bengaluru, KA &bull; IN
              </span>
            </div>

          </div>

          {/* Right Column: Clean Circular Profile Photo */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Ambient circular background glow */}
            <div className="absolute w-72 h-72 sm:w-88 sm:h-88 bg-gradient-to-tr from-violet-600/30 via-indigo-600/20 to-cyan-500/30 rounded-full blur-2xl -z-10 scale-95" />

            {/* Circular Frame Container */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-88 md:h-88 rounded-full p-[4px] bg-gradient-to-b from-cyan-400 via-indigo-500 to-violet-600 shadow-2xl shadow-violet-500/25 group">
              
              {/* Inner Circle Image Container */}
              <div className="w-full h-full rounded-full overflow-hidden bg-[#0c1220]">
                <img 
                  src="/profile.jpg" 
                  alt="Bhavana Vaidya" 
                  className="w-full h-full object-cover object-top filter brightness-[1.02] contrast-[1.03] group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
