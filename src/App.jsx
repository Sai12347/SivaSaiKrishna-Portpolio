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
import { PROFILE, PROJECTS, PROOF_METRICS } from './data/portfolioData';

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
  const [activeProject, setActiveProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleInspectProjectById = (projectId) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      setActiveProject(found);
    }
  };

  return (
    <div id="top" className="min-h-screen bg-white text-[#1D1D1F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0071E3] focus:px-4 py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <TopNav onOpenResume={() => setResumeOpen(true)} />

      <main id="main-content">
        {/* Flagship Daylight Product-Company Hero */}
        <section
          aria-labelledby="hero-heading"
          className="flagship-stage relative overflow-hidden"
        >
          <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 lg:pt-20 lg:pb-20">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              {/* Left Column: Crisp Apple/Google Two-Tone Display Typography & Single Primary CTA */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between lg:col-span-7"
              >
                <div>
                  <p className="text-sm font-medium text-[#6E6E73]">
                    {PROFILE.location} · Software Engineering Graduate · VIT-AP 2026
                  </p>

                  <h1
                    id="hero-heading"
                    className="mt-4 font-display text-[clamp(2.5rem,4.8vw,4.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#1D1D1F] text-balance"
                  >
                    Backend &amp; full-stack systems.{' '}
                    <span className="text-[#6E6E73]">
                      Engineered for reliability.
                    </span>
                  </h1>

                  <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-[#424245] sm:text-[17px]">
                    {PROFILE.summary}
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#projects"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0077ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] whitespace-nowrap shrink-0"
                  >
                    Explore Projects
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-white px-5 py-2.5 text-sm font-medium text-[#1D1D1F] transition-colors duration-150 hover:border-[#0071E3] hover:text-[#0071E3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] whitespace-nowrap shrink-0"
                  >
                    GitHub
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex min-h-[46px] items-center px-2 py-2.5 text-sm font-medium text-[#0071E3] transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0071E3] whitespace-nowrap shrink-0"
                  >
                    Get in touch
                  </a>
                </div>
              </motion.div>

              {/* Right Column: Sculptural Rounded-28px Editorial Portrait */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none"
              >
                <HeroPortrait />
              </motion.div>
            </div>

            {/* Full-Width 4-Column Apple/Google Metric Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label="Key engineering highlights"
              className="mt-12 grid grid-cols-1 divide-y divide-[#E5E5EA] rounded-[24px] bg-[#F5F5F7] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
            >
              {PROOF_METRICS.map((metric) => (
                <div key={metric.label} className="p-6">
                  <p className="font-mono-tabular text-2xl font-medium tracking-tight text-[#0071E3] sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#1D1D1F]">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#6E6E73]">
                    {metric.context}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Clean Subtle Tech Ribbon */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-t border-b border-[#E8E8ED] bg-[#F5F5F7]/70 py-3.5"
        >
          <div className="animate-marquee flex w-max items-center gap-8 text-xs font-medium text-[#6E6E73]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="inline-flex items-center gap-8 whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-[#0071E3]/50">·</span>
              </span>
            ))}
          </div>
        </div>

        <ProjectsSection onSelectProject={setActiveProject} />

        {/* Interactive Systems Architecture Gallery Band */}
        <section
          aria-label="Interactive System Architecture Blueprint"
          className="bg-[#F5F5F7] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-medium text-[#6E6E73]">
                System Architecture
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-4xl text-balance">
                Under the hood.{' '}
                <span className="text-[#6E6E73]">
                  Explore every service and data path.
                </span>
              </h2>
            </div>
            <ArchitectureBlueprint
              initialBlueprintId="codesystem"
              onInspectProject={handleInspectProjectById}
            />
          </div>
        </section>

        <SkillsSection onSelectProject={setActiveProject} />

        <ExperienceSection />

        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      {/* Quiet Apple/Google Light Footer */}
      <footer className="border-t border-[#E5E5EA] bg-[#F5F5F7]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-5 py-8 text-xs text-[#6E6E73] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#1D1D1F]"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-[#1D1D1F]"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="transition-colors hover:text-[#1D1D1F] cursor-pointer"
            >
              Resume PDF
            </button>
            <a
              href="#top"
              className="transition-colors hover:text-[#1D1D1F]"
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
