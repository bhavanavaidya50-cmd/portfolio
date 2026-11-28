import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { HireMeModal } from './components/HireMeModal';
import { downloadResumePdf } from './utils/resumeGenerator';

export const App: React.FC = () => {
  const [isHireMeOpen, setIsHireMeOpen] = useState(false);

  const handleOpenHireMe = () => setIsHireMeOpen(true);
  const handleCloseHireMe = () => setIsHireMeOpen(false);
  const handleDownloadResume = () => downloadResumePdf();

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans transition-colors duration-300">
      {/* Navigation */}
      <Navbar 
        onOpenHireMe={handleOpenHireMe} 
        onDownloadResume={handleDownloadResume} 
      />

      {/* Main Sections */}
      <main className="flex-grow">
        <Hero 
          onOpenHireMe={handleOpenHireMe} 
          onDownloadResume={handleDownloadResume} 
        />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Recruiter / Hire Me Modal */}
      <HireMeModal 
        isOpen={isHireMeOpen} 
        onClose={handleCloseHireMe} 
      />
    </div>
  );
};

export default App;
