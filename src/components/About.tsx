import React from 'react';
import { 
  Layers, 
  Brain, 
  Database, 
  Lightbulb, 
  GraduationCap, 
  CheckCircle,
  Sparkles,
  MapPin,
  Mail,
  Phone
} from 'lucide-react';
import { PERSONAL_INFO, HIGHLIGHT_CARDS } from '../data/portfolioData';

const iconMap: Record<string, React.ReactNode> = {
  Layers: <Layers className="w-6 h-6 text-violet-400" />,
  Brain: <Brain className="w-6 h-6 text-cyan-400" />,
  Database: <Database className="w-6 h-6 text-indigo-400" />,
  Lightbulb: <Lightbulb className="w-6 h-6 text-amber-400" />
};

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-950/40 border border-violet-500/30 text-xs font-mono text-violet-300 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Profile &amp; Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            MCA graduate with strong expertise in Full Stack Development, Java Enterprise Architecture, AI Integration, and Data Analytics.
          </p>
        </div>

        {/* Narrative & Details Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Detailed Biography Card */}
          <div className="lg:col-span-7 bg-slate-900/60 rounded-3xl p-8 border border-white/10 backdrop-blur-md flex flex-col justify-between">
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                <GraduationCap className="w-6 h-6 text-cyan-400" />
                <h3 className="text-lg font-bold text-white">Engineering Practical, Scalable Solutions</h3>
              </div>
              <p>
                I am an <strong className="text-white">MCA graduate</strong> with a rigorous background in software engineering, modern object-oriented paradigms, and system design. My primary focus lies in <strong className="text-cyan-300">Full Stack Java Development</strong>, where I construct resilient backends with Spring Boot, Hibernate ORM, and high-performance REST APIs.
              </p>
              <p>
                Beyond core Java enterprise systems, I possess direct practical experience developing <strong className="text-violet-300">AI-powered conversational systems</strong> using Retrieval-Augmented Generation (RAG), vector stores (FAISS), and Llama-based LLMs, bridging language models with production frontends built in React and Next.js.
              </p>
              <p>
                My development philosophy prioritizes <strong className="text-emerald-300">clean architecture</strong>, reliable relational database design (MySQL, PostgreSQL), low-latency caching (Redis), and responsive user experiences that solve real-world problems.
              </p>
            </div>

            {/* Quick Metadata Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 mt-6 border-t border-white/10 font-mono text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Bengaluru, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-violet-400 shrink-0" />
                <span className="truncate">bhavanamvaidya@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 8147359721</span>
              </div>
            </div>
          </div>

          {/* Verified Statistics Column */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {PERSONAL_INFO.verifiedStats.map((stat, idx) => (
              <div 
                key={idx}
                className="bg-slate-900/50 hover:bg-slate-800/60 transition-colors duration-300 rounded-3xl p-6 border border-white/10 flex flex-col justify-center items-center text-center group"
              >
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-300 mt-2">
                  {stat.label}
                </div>
                <div className="mt-3 flex items-center gap-1 text-[11px] font-mono text-emerald-400">
                  <CheckCircle className="w-3 h-3" />
                  <span>Verified</span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* 4 Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHT_CARDS.map((card, idx) => (
            <div 
              key={idx}
              className="bg-slate-900/40 hover:bg-slate-800/50 border border-white/10 hover:border-cyan-500/30 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-lg shadow-black/20"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-cyan-500/40 transition-all duration-300">
                  {iconMap[card.icon]}
                </div>
                <h4 className="text-base font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {card.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/5 flex items-center text-[11px] font-mono text-cyan-400/80">
                <span>Core Competency</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
