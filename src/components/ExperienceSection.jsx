import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-[#F5F5F7]"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#6E6E73]">
            03. Background &amp; Credentials
          </p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-5xl text-balance"
          >
            Built on fundamentals.{' '}
            <span className="text-[#6E6E73]">
              Full-stack training and graduate engineering.
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Training & Experience Column */}
          <div className="flex flex-col justify-between rounded-[28px] bg-white p-6 shadow-[0_14px_34px_-26px_rgba(0,0,0,0.12)] sm:p-8 lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#6E6E73]">
                Industry Training
              </p>
              {EXPERIENCE.map((item) => (
                <div key={item.organization} className="mt-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                      {item.role}
                    </h3>
                    <span className="font-mono-tabular text-xs font-medium text-[#0071E3]">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-[#6E6E73]">
                    {item.organization} · {item.type}
                  </p>

                  <ul className="mt-6 space-y-4 border-t border-[#E8E8ED] pt-6 text-sm leading-relaxed text-[#424245]">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071E3]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-[#E8E8ED] pt-4 text-xs text-[#6E6E73]">
              Core stack in practice: Core Java · REST APIs · MySQL · React · TypeScript · Postman · Git/GitHub
            </div>
          </div>

          {/* Education Column */}
          <div className="flex flex-col justify-between rounded-[28px] bg-white p-6 shadow-[0_14px_34px_-26px_rgba(0,0,0,0.12)] sm:p-8 lg:col-span-6">
            <div>
              <p className="text-xs font-medium text-[#6E6E73]">
                Academic Foundation
              </p>
              <div className="mt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                    {EDUCATION.degree}
                  </h3>
                  <span className="font-mono-tabular text-xs font-medium text-[#0071E3]">
                    {EDUCATION.period}
                  </span>
                </div>

                <p className="mt-1.5 text-sm font-medium text-[#6E6E73]">
                  {EDUCATION.institution} · {EDUCATION.location}
                </p>

                <div className="mt-6 flex items-baseline justify-between border-t border-[#E8E8ED] pt-6">
                  <span className="text-sm text-[#6E6E73]">Cumulative GPA</span>
                  <span className="font-mono-tabular text-2xl font-semibold text-[#1D1D1F]">
                    {EDUCATION.cgpa}
                  </span>
                </div>

                <div className="mt-6 border-t border-[#E8E8ED] pt-6">
                  <p className="text-xs font-medium text-[#6E6E73]">
                    Relevant Coursework
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#1D1D1F]">
                    {EDUCATION.coursework.join('  ·  ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#E8E8ED] pt-4 text-xs text-[#6E6E73]">
              5-year integrated graduate software engineering program focused on CS fundamentals and system reliability.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
