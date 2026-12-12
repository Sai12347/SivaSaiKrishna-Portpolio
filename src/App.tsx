import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { ArchitectureBlueprint } from './components/ArchitectureBlueprint';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroPortrait } from './components/HeroPortrait';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { TopNav } from './components/TopNav';
import {
  PROFILE,
  PROJECTS,
  PROOF_METRICS,
  type ProjectItem,
} from './data/portfolioData';

const MARQUEE_ITEMS = [
  'Java 21 & Spring Boot',
  'RESTful APIs & JWT Security',
  'MySQL Schema & Stored Procedures',
  'AWS DynamoDB & S3',
  'Docker Compose & Nginx',
  'Prometheus & Grafana',
  'React & TypeScript',
  'JUnit · Vitest · GitHub Actions CI',
];

export default function App() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleInspectProjectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      setActiveProject(found);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#060709] text-[#F5F4F0]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#F2B705] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#090A0D]"
      >
        Skip to main content
      </a>

      <TopNav onOpenResume={() => setResumeOpen(true)} />

      <main id="main-content">
        {/* Widescreen Cinematic Hero Stage */}
        <section
          aria-labelledby="hero-heading"
          className="cinema-spotlight cinema-grain relative overflow-hidden"
        >
          <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 lg:pt-20 lg:pb-22">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              {/* Left Column: Editorial Display Typography & Single Dominant CTA */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between lg:col-span-7"
              >
                <div>
                  <p className="text-xs font-medium text-[#A1A7B5]">
                    {PROFILE.location} · Software Engineering Graduate · VIT-AP 2026
                  </p>

                  <h1
                    id="hero-heading"
                    className="mt-4 font-display text-[clamp(2.9rem,5.2vw,4.75rem)] font-semibold leading-[0.98] tracking-tight text-[#F5F4F0] text-balance"
                  >
                    Backend &amp; full-stack systems{' '}
                    <span className="italic text-[#F2B705]">
                      engineered for reliability.
                    </span>
                  </h1>

                  <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[#B4B9C5]">
                    {PROFILE.summary}
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#090A0D] transition-colors duration-150 hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] whitespace-nowrap shrink-0"
                  >
                    Explore Selected Work
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-lg border border-[#282F3D] bg-[#0D1016] px-4 py-2.5 text-sm font-medium text-[#F5F4F0] transition-colors duration-150 hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] whitespace-nowrap shrink-0"
                  >
                    GitHub
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex min-h-[46px] items-center px-2 py-2.5 text-sm font-medium text-[#A1A7B5] transition-colors hover:text-[#F5F4F0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B705] whitespace-nowrap shrink-0"
                  >
                    Get in Touch
                  </a>
                </div>
              </motion.div>

              {/* Right Column: Cropped Editorial Cinema Portrait (Matching Height Focal Anchor) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none"
              >
                <HeroPortrait />
              </motion.div>
            </div>

            {/* Full-Width 4-Column Widescreen Proof Ribbon */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label="Key engineering highlights"
              className="mt-12 grid grid-cols-1 divide-y divide-[#1E222B] rounded-2xl border border-[#1F242E] bg-[#0D1016]/90 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
            >
              {PROOF_METRICS.map((metric) => (
                <div key={metric.label} className="p-5 sm:p-6">
                  <p className="font-mono-tabular text-2xl font-medium tracking-tight text-[#F2B705] sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#F5F4F0]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#9AA1B2]">
                    {metric.context}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Subtle Editorial Cinema Marquee Ribbon */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-t border-b border-[#1E222B] bg-[#0A0C11] py-4"
        >
          <div className="animate-marquee flex w-max items-center gap-8 text-xs font-medium text-[#9AA1B2]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="inline-flex items-center gap-8 whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-[#F2B705]/60">·</span>
              </span>
            ))}
          </div>
        </div>

        <ProjectsSection onSelectProject={setActiveProject} />

        {/* Interactive Systems Architecture Showcase */}
        <section
          aria-label="Interactive System Architecture Blueprint"
          className="mx-auto max-w-[1200px] px-5 pb-20 sm:px-8 sm:pb-24"
        >
          <ArchitectureBlueprint
            initialBlueprintId="codesystem"
            onInspectProject={handleInspectProjectById}
          />
        </section>

        <SkillsSection onSelectProject={setActiveProject} />

        <ExperienceSection />

        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      {/* Quiet, Restrained Cinema Footer */}
      <footer className="border-t border-[#1E222B] bg-[#060709]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-8 text-xs text-[#9AA1B2] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#F5F4F0]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#F5F4F0]"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="transition-colors hover:text-[#F5F4F0] cursor-pointer"
            >
              Resume PDF
            </button>
            <a
              href="#top"
              className="transition-colors hover:text-[#F5F4F0]"
            >
              Back to top
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onNavigate={(next) => setActiveProject(next)}
      />

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
