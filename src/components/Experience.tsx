import React from 'react';
import { 
  Sparkles, 
  Calendar, 
  Building2, 
  CheckCircle2, 
  Terminal, 
  Cpu, 
  Layers 
} from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-950/40 border border-violet-500/30 text-xs font-mono text-violet-300 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Career Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Verified enterprise trainee and internship history demonstrating practical problem-solving in Java backends and AI systems.
          </p>
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Central Timeline Spine */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 -translate-x-1/2 w-0.5 bg-gradient-to-b from-violet-500 via-cyan-500 to-indigo-500 opacity-30" />

          <div className="space-y-12">
            {EXPERIENCES.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={exp.id} 
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Center Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-9 h-9 rounded-full bg-[#0b0f19] border-2 border-cyan-400 shadow-lg shadow-cyan-500/20 z-10">
                    {exp.iconType === 'java' ? (
                      <Layers className="w-4 h-4 text-violet-400" />
                    ) : (
                      <Cpu className="w-4 h-4 text-cyan-400" />
                    )}
                  </div>

                  {/* Empty side space for desktop alignment */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Timeline Card */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <div className="bg-slate-900/70 hover:bg-slate-800/80 border border-white/10 hover:border-cyan-500/30 rounded-3xl p-6 sm:p-7 shadow-xl shadow-black/20 transition-all duration-300 group">
                      
                      {/* Top Meta Details */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 border border-white/10 text-[11px] font-mono text-cyan-400">
                          <Calendar className="w-3 h-3" />
                          {exp.period}
                        </span>
                        <span className="text-[11px] font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded-md">
                          {exp.type}
                        </span>
                      </div>

                      {/* Role & Org */}
                      <div className="mt-4 mb-3">
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-300 mt-1">
                          <Building2 className="w-4 h-4 text-violet-400" />
                          <span>{exp.organization}</span>
                        </div>
                      </div>

                      {/* Responsibilities list */}
                      <ul className="space-y-2.5 my-4 text-xs sm:text-sm text-slate-300">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2.5 leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Skills applied footer */}
                      <div className="pt-4 border-t border-white/10">
                        <div className="flex items-center gap-2 mb-2 text-[11px] font-mono text-slate-400">
                          <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Key Technologies Applied:</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.skills.map((skill, sIdx) => (
                            <span 
                              key={sIdx}
                              className="px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 text-xs font-mono border border-white/5"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
