import React from 'react';
import { 
  Sparkles, 
  Medal, 
  Trophy, 
  Award, 
  GraduationCap, 
  Flame 
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

const achievementIcons: Record<string, React.ReactNode> = {
  Medal: <Medal className="w-6 h-6 text-amber-400" />,
  Trophy: <Trophy className="w-6 h-6 text-yellow-400" />,
  Award: <Award className="w-6 h-6 text-cyan-400" />,
  GraduationCap: <GraduationCap className="w-6 h-6 text-violet-400" />
};

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-950/40 border border-violet-500/30 text-xs font-mono text-violet-300 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Honors &amp; Milestones</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Achievements</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Demonstrated resilience, team leadership, and competitive dedication across athletic track &amp; field and collegiate technical hackathons.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900/60 hover:bg-slate-800/80 border border-white/10 hover:border-cyan-500/30 rounded-3xl p-6 sm:p-7 flex gap-5 items-start transition-all duration-300 group shadow-lg shadow-black/20 hover:-translate-y-1"
            >
              <div className="p-3.5 rounded-2xl bg-slate-800/90 border border-white/10 group-hover:scale-110 group-hover:border-amber-400/30 transition-all duration-300 shrink-0">
                {achievementIcons[item.icon] || <Flame className="w-6 h-6 text-amber-400" />}
              </div>

              <div className="space-y-2">
                <span className="inline-block text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
