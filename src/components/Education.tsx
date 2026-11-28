import React from 'react';
import { 
  Sparkles, 
  GraduationCap, 
  Calendar, 
  Award, 
  Building, 
  CheckCircle2, 
  MapPin 
} from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-950/40 border border-violet-500/30 text-xs font-mono text-violet-300 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">&amp; Degrees</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Formal computer science degree qualifications highlighting enterprise software development and academic excellence.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {EDUCATION.map((edu) => (
            <div
              key={edu.id}
              className="bg-slate-900/60 hover:bg-slate-800/80 border border-white/10 hover:border-violet-500/30 rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 group shadow-xl shadow-black/20"
            >
              <div>
                {/* Top Badge & Year */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="p-2.5 rounded-xl bg-violet-950/60 border border-violet-500/30 text-violet-300">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-xs font-mono text-slate-300 border border-white/10">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Graduating: {edu.year}</span>
                  </div>
                </div>

                {/* Degree & Institution */}
                <div className="mt-5 mb-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-slate-300 font-medium mt-1">
                    <Building className="w-4 h-4 text-violet-400 shrink-0" />
                    <span>{edu.institution}</span>
                  </div>
                  {edu.location && (
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1 font-mono">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{edu.location}</span>
                    </div>
                  )}
                </div>

                {/* CGPA / Score Pill */}
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs font-mono text-emerald-400 mb-6">
                  <Award className="w-4 h-4" />
                  <span className="font-semibold">{edu.score}</span>
                </div>

                {/* Key Coursework / Highlights */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Key Highlights</h4>
                  {edu.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified academic tag */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Verified Academic Credentials</span>
                <span className="text-emerald-400">&bull; Distinction</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
