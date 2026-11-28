import React from 'react';
import { 
  Sparkles, 
  Award, 
  Calendar, 
  CheckCircle 
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden border-t border-white/5 bg-[#0a0e17]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-300 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Certifications</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Continuous technical upskilling across Data Analytics, Python programming, NPTEL data science, and AI automation.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="bg-slate-900/60 hover:bg-slate-800/70 border border-white/10 hover:border-cyan-500/30 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 group shadow-lg shadow-black/20 hover:-translate-y-1"
            >
              <div>
                {/* Header Icon & Date */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="w-10 h-10 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center group-hover:border-cyan-500/40 transition-colors">
                    <Award className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-violet-400" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                {/* Title & Issuer */}
                <div className="mt-4 mb-4">
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-300 mt-1 flex items-center gap-1.5">
                    <span className="text-slate-400">Issued by:</span>
                    <span className="text-violet-300 font-semibold">{cert.issuer}</span>
                  </p>
                </div>

                {/* Topics Covered */}
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono uppercase text-slate-400">Topics &amp; Competencies:</span>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.topics.map((topic, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 text-xs font-mono border border-white/5"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer validation status */}
              <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono">
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Completed &amp; Validated</span>
                </span>
                <span className="text-slate-500">Official</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
