import { PERSONAL_INFO, EXPERIENCES, EDUCATION, SKILL_CATEGORIES, PROJECTS, CERTIFICATIONS, ACHIEVEMENTS } from '../data/portfolioData';

export const generateResumeHtml = (): string => {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${PERSONAL_INFO.name} - Resume</title>
      <style>
        body {
          font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
          color: #1f2937;
          line-height: 1.45;
          margin: 0;
          padding: 24px;
          background: #ffffff;
        }
        .header {
          border-bottom: 2px solid #3b82f6;
          padding-bottom: 12px;
          margin-bottom: 16px;
        }
        h1 {
          margin: 0;
          font-size: 26px;
          color: #111827;
        }
        .title {
          font-size: 14px;
          font-weight: 600;
          color: #4f46e5;
          margin: 4px 0;
        }
        .contact-bar {
          font-size: 11px;
          color: #4b5563;
        }
        h2 {
          font-size: 14px;
          text-transform: uppercase;
          color: #1e3a8a;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 4px;
          margin-top: 14px;
          margin-bottom: 8px;
          letter-spacing: 0.05em;
        }
        .section {
          margin-bottom: 12px;
        }
        .item-header {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          font-weight: bold;
          color: #111827;
        }
        .item-sub {
          font-size: 11px;
          font-style: italic;
          color: #4b5563;
          margin-bottom: 4px;
        }
        ul {
          margin: 2px 0 6px 18px;
          padding: 0;
          font-size: 11px;
          color: #374151;
        }
        li {
          margin-bottom: 3px;
        }
        .skills-grid {
          font-size: 11px;
          display: grid;
          grid-template-columns: 140px 1fr;
          row-gap: 4px;
        }
        .skill-cat {
          font-weight: bold;
          color: #374151;
        }
        @media print {
          body { padding: 0; }
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>${PERSONAL_INFO.name}</h1>
        <div class="title">${PERSONAL_INFO.title}</div>
        <div class="contact-bar">
          Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone} | Location: ${PERSONAL_INFO.location} | GitHub: ${PERSONAL_INFO.github}
        </div>
      </div>

      <div class="section">
        <h2>Professional Profile</h2>
        <p style="font-size: 11px; margin: 0; color: #374151;">
          ${PERSONAL_INFO.profileSummary}
        </p>
      </div>

      <div class="section">
        <h2>Technical Skills</h2>
        <div class="skills-grid">
          ${SKILL_CATEGORIES.map(c => `
            <div class="skill-cat">${c.category}:</div>
            <div>${c.skills.map(s => s.name).join(', ')}</div>
          `).join('')}
        </div>
      </div>

      <div class="section">
        <h2>Professional Experience</h2>
        ${EXPERIENCES.map(e => `
          <div style="margin-bottom: 8px;">
            <div class="item-header">
              <span>${e.role} — ${e.organization}</span>
              <span>${e.period}</span>
            </div>
            <div class="item-sub">${e.type}</div>
            <ul>
              ${e.responsibilities.map(r => `<li>${r}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>

      <div class="section">
        <h2>Featured Projects</h2>
        ${PROJECTS.slice(0, 4).map(p => `
          <div style="margin-bottom: 8px;">
            <div class="item-header">
              <span>${p.title}</span>
              <span style="font-weight: normal; font-size: 10px; color: #6b7280;">Stack: ${p.technologies.slice(0, 5).join(', ')}</span>
            </div>
            <div class="item-sub">${p.description}</div>
            <ul>
              ${p.features.slice(0, 3).map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>

      <div class="section">
        <h2>Education</h2>
        ${EDUCATION.map(ed => `
          <div style="margin-bottom: 6px;">
            <div class="item-header">
              <span>${ed.degree} — ${ed.institution}</span>
              <span>${ed.year}</span>
            </div>
            <div style="font-size: 11px; color: #047857; font-weight: 600;">${ed.score}</div>
          </div>
        `).join('')}
      </div>

      <div class="section">
        <h2>Certifications</h2>
        <ul style="margin-top: 4px;">
          ${CERTIFICATIONS.map(c => `
            <li><strong>${c.title}</strong> — ${c.issuer} (${c.date})</li>
          `).join('')}
        </ul>
      </div>

      <div class="section">
        <h2>Key Achievements</h2>
        <ul style="margin-top: 4px;">
          ${ACHIEVEMENTS.map(a => `
            <li><strong>${a.title}</strong>: ${a.description}</li>
          `).join('')}
        </ul>
      </div>
    </body>
    </html>
  `;
};

export const downloadResumePdf = () => {
  const htmlContent = generateResumeHtml();
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 400);
  }
};
