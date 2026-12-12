import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import {
  PROJECTS,
  SKILL_GROUPS,
  type ProjectItem,
  type SkillDomain,
} from '../data/portfolioData';
import {
  filterSkillGroups,
  getProjectsUsingSkill,
} from '../utils/portfolioLogic';

interface SkillsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const DOMAIN_TABS: { id: SkillDomain; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'core', label: 'Core & CS' },
  { id: 'backend-data', label: 'Backend & Data' },
  { id: 'cloud-testing', label: 'Cloud, DevOps & Testing' },
];

export function SkillsSection({ onSelectProject }: SkillsSectionProps) {
  const [domain, setDomain] = useState<SkillDomain>('all');
  const [selectedSkill, setSelectedSkill] = useState<string>('Java (Primary)');

  const visibleGroups = filterSkillGroups(SKILL_GROUPS, domain);
  const relatedProjects = getProjectsUsingSkill(PROJECTS, selectedSkill);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-[#1E222B] bg-[#0A0C11]"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#9AA1B2]">
            02. Technical Capabilities
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F5F4F0] sm:text-5xl text-balance"
          >
            Core Java depth paired with{' '}
            <span className="italic text-[#F2B705]">cloud &amp; testing rigor.</span>
          </h2>
        </div>

        <div className="mt-8">
          <div
            role="group"
            aria-label="Filter technical skills by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#1E222B] bg-[#060709] p-1 sm:flex-nowrap"
          >
            {DOMAIN_TABS.map((tab) => {
              const active = domain === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDomain(tab.id)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F2B705] ${
                    active
                      ? 'bg-[#F2B705] text-[#090A0D] font-semibold'
                      : 'text-[#A1A7B5] hover:text-[#F5F4F0]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Claim-to-Proof Skill Inspector Bar */}
        <div
          data-testid="skill-proof-bar"
          className="mt-8 flex flex-col gap-3 rounded-xl border border-[#232833] bg-[#0F131B] px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="text-sm text-[#B4B9C5]">
            <span className="font-medium text-[#F5F4F0]">
              Selected capability:{' '}
            </span>
            <span className="font-mono-tabular font-medium text-[#F2B705]">
              {selectedSkill}
            </span>
            <span className="mx-2 text-[#4B5565]" aria-hidden="true">
              ·
            </span>
            <span>
              {relatedProjects.length > 0
                ? `Applied in ${relatedProjects.length} ${relatedProjects.length === 1 ? 'project' : 'projects'}`
                : 'Core engineering foundation across coursework & training'}
            </span>
          </div>

          {relatedProjects.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              {relatedProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5F4F0] transition-colors hover:text-[#F2B705] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {project.title.split('—')[0].trim()}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Hairline-Divided Skills Ledger */}
        <div className="mt-8 divide-y divide-[#1E222B] border-t border-b border-[#1E222B]">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8"
            >
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono-tabular text-xs font-medium text-[#F2B705]">
                    {group.index}
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#F5F4F0]">
                    {group.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9AA1B2]">
                  {group.summary}
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm leading-relaxed">
                  {group.items.map((item, idx) => {
                    const isSelected = selectedSkill === item;
                    return (
                      <span key={item} className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedSkill(item)}
                          aria-pressed={isSelected}
                          className={`rounded px-2 py-0.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F2B705] ${
                            isSelected
                              ? 'bg-[#241E0E] font-semibold text-[#F2B705]'
                              : 'font-medium text-[#D6D9E0] hover:text-[#F2B705]'
                          }`}
                        >
                          {item}
                        </button>
                        {idx < group.items.length - 1 && (
                          <span className="text-[#363E4F]" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
