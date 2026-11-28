import React, { useState } from 'react';
import { 
  Sparkles, 
  Code2, 
  Layout, 
  Server, 
  Database, 
  Brain, 
  BarChart3, 
  Cloud 
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const categoryIcons: Record<string, React.ReactNode> = {
  "Programming Languages": <Code2 className="w-5 h-5 text-amber-400" />,
  "Frontend Development": <Layout className="w-5 h-5 text-cyan-400" />,
  "Backend Development": <Server className="w-5 h-5 text-violet-400" />,
  "Databases & Caching": <Database className="w-5 h-5 text-indigo-400" />,
  "AI & Machine Learning": <Brain className="w-5 h-5 text-rose-400" />,
  "Data Analytics": <BarChart3 className="w-5 h-5 text-emerald-400" />,
  "Cloud & Dev Tools": <Cloud className="w-5 h-5 text-sky-400" />
};

export const Skills: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const filterOptions = ['All', ...SKILL_CATEGORIES.map(c => c.category)];

  const displayedCategories = selectedFilter === 'All' 
    ? SKILL_CATEGORIES 
    : SKILL_CATEGORIES.filter(c => c.category === selectedFilter);

  return (
    <section id="skills" className="py-24 relative overflow-hidden border-t border-white/5 bg-[#0a0e17]/50">
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-violet-600/10 rounded-full blur-[110px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[110px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-300 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>Technical Proficiencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Categorized technical toolkit built through rigorous academic coursework, enterprise Java training, and hands-on production internships.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${
                selectedFilter === filter
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-500/20'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-white/5'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedCategories.map((cat, idx) => (
            <div 
              key={idx}
              className="bg-slate-900/60 hover:bg-slate-800/70 border border-white/10 hover:border-violet-500/30 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group shadow-lg shadow-black/20"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-slate-800/80 border border-white/10 group-hover:scale-105 transition-transform duration-200">
                      {categoryIcons[cat.category] || <Code2 className="w-5 h-5 text-cyan-400" />}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {cat.category}
                      </h3>
                      <p className="text-[11px] text-slate-400 line-clamp-1">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500">
                    {cat.skills.length} skills
                  </span>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 ${
                        skill.highlight
                          ? 'bg-slate-800 text-slate-200 border border-cyan-500/30 hover:border-cyan-400 hover:text-cyan-300 shadow-sm shadow-cyan-500/5'
                          : 'bg-slate-800/50 text-slate-300 border border-white/5 hover:border-white/20'
                      }`}
                    >
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified practical application footer */}
              <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Production &amp; Project Proven</span>
                <span className="text-cyan-400/80">&bull; Verified</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
