import { Download, ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  RESUME_PDF_PATH,
  SKILL_GROUPS,
} from '../data/portfolioData';

export function ResumeModal({ isOpen, onClose }) {
  const [viewMode, setViewMode] = useState('pdf');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E8ED] px-6 py-4">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-xl font-semibold text-[#1D1D1F]"
            >
              {PROFILE.fullName} — Resume
            </h2>
            <p className="text-xs text-[#6E6E73]">
              {PROFILE.location} · {PROFILE.email}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mode Switcher */}
            <div
              role="group"
              aria-label="Resume view format"
              className="inline-flex rounded-full bg-[#F5F5F7] p-1"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'pdf'}
                onClick={() => setViewMode('pdf')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'pdf'
                    ? 'bg-white text-[#1D1D1F] shadow-sm font-semibold'
                    : 'text-[#515154] hover:text-[#1D1D1F]'
                }`}
              >
                PDF Document
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'summary'}
                onClick={() => setViewMode('summary')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'summary'
                    ? 'bg-white text-[#1D1D1F] shadow-sm font-semibold'
                    : 'text-[#515154] hover:text-[#1D1D1F]'
                }`}
              >
                Readable Text
              </button>
            </div>

            <a
              href={RESUME_PDF_PATH}
              download="Chenchu_Siva_Sai_Krishna_Resume.pdf"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#0071E3] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0077ED] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </a>

            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Resume PDF in new tab"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED]"
            >
              <ExternalLink className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto bg-[#F5F5F7]">
          {viewMode === 'pdf' ? (
            <div className="h-[72vh] w-full">
              <iframe
                src={RESUME_PDF_PATH}
                title="Chenchu Siva Sai Krishna Resume PDF"
                className="h-full w-full border-0 bg-white"
              />
            </div>
          ) : (
            <div className="mx-auto max-w-3xl space-y-6 bg-white p-6 text-sm leading-relaxed text-[#424245] sm:p-8">
              <div className="border-b border-[#E8E8ED] pb-4">
                <h3 className="font-display text-2xl font-semibold text-[#1D1D1F]">
                  {PROFILE.fullName}
                </h3>
                <p className="mt-1 text-xs text-[#6E6E73]">
                  {PROFILE.location} · {PROFILE.phone} · {PROFILE.email} · {PROFILE.githubDisplay}
                </p>
                <p className="mt-3">{PROFILE.summary}</p>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-[#0071E3]">
                  Education
                </h4>
                <p className="mt-1 font-semibold text-[#1D1D1F]">
                  {EDUCATION.institution} — {EDUCATION.degree} ({EDUCATION.period})
                </p>
                <p className="text-xs text-[#6E6E73]">
                  CGPA: {EDUCATION.cgpa} · Coursework: {EDUCATION.coursework.join(', ')}
                </p>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-[#0071E3]">
                  Technical Skills
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {SKILL_GROUPS.map((group) => (
                    <li key={group.id}>
                      <span className="font-semibold text-[#1D1D1F]">
                        {group.title}:{' '}
                      </span>
                      <span>{group.items.join(', ')}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-[#0071E3]">
                  Projects
                </h4>
                <div className="mt-2 space-y-4">
                  {PROJECTS.map((project) => (
                    <div key={project.id}>
                      <p className="font-semibold text-[#1D1D1F]">
                        {project.title}
                      </p>
                      <p className="text-xs text-[#6E6E73]">
                        {project.stack.join(' · ')}
                      </p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs">
                        {project.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-base font-semibold text-[#0071E3]">
                  Training
                </h4>
                {EXPERIENCE.map((exp) => (
                  <div key={exp.organization} className="mt-1.5">
                    <p className="font-semibold text-[#1D1D1F]">
                      {exp.role}, {exp.organization} ({exp.period})
                    </p>
                    <ul className="mt-1 list-disc space-y-1 pl-5 text-xs">
                      {exp.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
