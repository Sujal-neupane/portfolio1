import React from "react";
import { EDUCATION, EXPERIENCE } from "@/data/portfolioData";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-[#E2E0D8] bg-[#FFFFFF] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6B6963]">
          02 // EXPERIENCE &amp; EDUCATION
        </p>
        <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#141413]">
          Field-tested delivery.
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Experience Column */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#6B6963] border-b border-[#E2E0D8] pb-3">
              Work Experience
            </h3>

            {EXPERIENCE.map((exp) => (
              <div
                key={exp.role}
                className="rounded-2xl border border-[#E2E0D8] bg-[#F5F4F0] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#1E5631] px-3 py-1 font-mono text-[11px] font-medium text-[#F5F4F0]">
                    {exp.timeframe}
                  </span>
                  <span className="font-mono text-xs text-[#6B6963]">
                    {exp.location}
                  </span>
                </div>

                <h4 className="mt-4 text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#141413]">
                  {exp.role}
                </h4>
                <p className="mt-1 font-mono text-xs text-[#6B6963]">
                  {exp.company}
                </p>

                <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-[#141413]">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#141413]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[#6B6963] border-b border-[#E2E0D8] pb-3">
              Education
            </h3>

            <div className="space-y-4">
              {EDUCATION.map((edu, index) => (
                <div
                  key={edu.degree}
                  className="rounded-2xl border border-[#E2E0D8] bg-[#F5F4F0] p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#141413]">
                      0{index + 1}
                    </span>
                    <span className="font-mono text-xs text-[#6B6963] tabular-nums">
                      {edu.timeframe}
                    </span>
                  </div>

                  <h4 className="mt-3 text-lg font-bold tracking-[-0.02em] text-[#141413]">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-[#141413]">
                    {edu.institution}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B6963]">{edu.campus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
