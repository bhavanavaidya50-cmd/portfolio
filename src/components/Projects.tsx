import React, { useState } from 'react';
import { 
  Sparkles, 
  ExternalLink, 
  Info, 
  X, 
  Code2, 
  CheckCircle2, 
  Layers, 
  Activity, 
  Cpu, 
  Gamepad2, 
  Globe 
} from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import { PROJECTS, Project } from '../data/portfolioData';

const projectCategoryIcons: Record<string, React.ReactNode> = {
  "AI & ML": <Cpu className="w-4 h-4 text-rose-400" />,
  "Full Stack": <Layers className="w-4 h-4 text-violet-400" />,
  "IoT / Cloud": <Activity className="w-4 h-4 text-emerald-400" />,
  "Web & Interactive": <Gamepad2 className="w-4 h-4 text-cyan-400" />
};

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Full Stack', 'AI & ML', 'IoT / Cloud', 'Web & Interactive'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden border-t border-white/5 bg-[#0a0e17]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-xs font-mono text-cyan-300 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-violet-400" />
            <span>Featured Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured <span className="bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl text-sm sm:text-base">
            Real-world systems, AI conversational workflows, enterprise microservices, and interactive web simulations.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-500/20'
                  : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-900/60 hover:bg-slate-800/70 border border-white/10 hover:border-cyan-500/30 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 group shadow-xl shadow-black/20 hover:-translate-y-1.5"
            >
              <div>
                {/* Visual Header / Banner */}
                <div className="h-44 relative bg-gradient-to-br from-slate-900 via-indigo-950/40 to-slate-950 p-6 flex flex-col justify-between border-b border-white/10 overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(#3b82f615_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                  
                  {/* Top Bar inside Banner */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/90 border border-white/10 text-[11px] font-mono text-slate-300">
                      {projectCategoryIcons[project.category] || <Globe className="w-3.5 h-3.5" />}
                      <span>{project.category}</span>
                    </span>

                    {project.featured && (
                      <span className="px-2.5 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30 text-[10px] font-mono uppercase tracking-wider">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Icon illustration in middle */}
                  <div className="relative z-10 my-auto flex items-center justify-center">
                    <div className="w-14 h-14 rounded-2xl bg-slate-800/80 border border-white/10 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:border-cyan-400/40 transition-all duration-300">
                      <Code2 className="w-7 h-7 text-cyan-400" />
                    </div>
                  </div>

                  {/* Subtitle tag */}
                  <div className="relative z-10 text-[11px] font-mono text-slate-400 truncate">
                    {project.subtitle}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Technologies tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1 mb-4">
                    {project.technologies.slice(0, 5).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[11px] font-mono border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-2 py-0.5 rounded-md bg-slate-800/50 text-slate-400 text-[11px] font-mono">
                        +{project.technologies.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="p-6 pt-0 border-t border-white/5 mt-auto">
                <div className="flex items-center gap-2 pt-4">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                  >
                    <Info className="w-3.5 h-3.5 text-cyan-400" />
                    <span>View Details</span>
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-slate-800 hover:bg-violet-950/80 border border-white/10 hover:border-violet-500/50 text-slate-300 hover:text-white transition-all"
                      title="GitHub Repository"
                      aria-label="GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  ) : null}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-md shadow-violet-500/20 hover:from-violet-500 hover:to-cyan-400 transition-all"
                      title="Live Demo"
                      aria-label="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Details Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0f172a] border border-white/10 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            
            {/* Close button */}
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="pr-10 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-white/10 text-xs font-mono text-cyan-400 mb-2">
                {projectCategoryIcons[activeModalProject.category]}
                {activeModalProject.category}
              </span>
              <h3 className="text-2xl font-bold text-white">
                {activeModalProject.title}
              </h3>
              <p className="text-sm font-mono text-slate-400 mt-1">
                {activeModalProject.subtitle}
              </p>
            </div>

            {/* In-depth description */}
            <div className="space-y-4 my-6 text-sm text-slate-300 leading-relaxed">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">Architecture &amp; Overview</h4>
              <p>{activeModalProject.longDescription}</p>

              {activeModalProject.architectureNotes && (
                <div className="p-3.5 rounded-xl bg-slate-900 border border-cyan-500/20 text-xs font-mono text-cyan-300">
                  <span className="text-slate-400">Architecture Note: </span>
                  {activeModalProject.architectureNotes}
                </div>
              )}
            </div>

            {/* Key Features */}
            <div className="my-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">Key Features</h4>
              <ul className="space-y-2">
                {activeModalProject.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies list */}
            <div className="my-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">Technologies Stack</h4>
              <div className="flex flex-wrap gap-2">
                {activeModalProject.technologies.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-slate-800 text-cyan-300 text-xs font-mono border border-cyan-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Links Footer */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap gap-3">
              {activeModalProject.liveUrl && (
                <a
                  href={activeModalProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white font-semibold text-xs shadow-md transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live Demo</span>
                </a>
              )}

              {activeModalProject.githubUrl && (
                <a
                  href={activeModalProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-white/10 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              )}

              {!activeModalProject.githubUrl && !activeModalProject.liveUrl && (
                <div className="text-xs font-mono text-slate-400 italic">
                  Repository available for demonstration upon request.
                </div>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
