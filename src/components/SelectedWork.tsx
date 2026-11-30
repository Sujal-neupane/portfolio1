"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolioData";
import { useMotionPreference } from "./MotionContext";

interface SelectedWorkProps {
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
}

export function SelectedWork({
  selectedProjectId,
  onSelectProject,
}: SelectedWorkProps) {
  const { reduceMotion } = useMotionPreference();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onSelectProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeProject, onSelectProject]);

  return (
    <section
      id="work"
      className="border-t border-[#E2E0D8] bg-[#F5F4F0] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#6B6963]">
              01 // SELECTED WORK
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#141413]">
              Shipped systems &amp; products.
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter projects by discipline"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`h-9 rounded-full px-4 font-mono text-xs transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#141413] text-[#F5F4F0]"
                      : "border border-[#E2E0D8] bg-[#FFFFFF] text-[#6B6963] hover:border-[#141413] hover:text-[#141413]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout={!reduceMotion}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.22 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#E2E0D8] bg-[#FFFFFF] p-6 sm:p-7 transition-colors hover:border-[#141413]"
              >
                <div>
                  {/* Top Meta Row */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: project.accentColor }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs font-semibold text-[#141413]">
                        {project.code}
                      </span>
                      <span className="font-mono text-xs text-[#6B6963]">
                        · {project.timeframe}
                      </span>
                    </div>

                    <span className="rounded-full border border-[#E2E0D8] bg-[#F5F4F0] px-2.5 py-0.5 font-mono text-[10px] text-[#6B6963]">
                      {project.subtitle}
                    </span>
                  </div>

                  {/* Title & Summary */}
                  <h3 className="mt-5 text-xl sm:text-2xl font-bold leading-snug tracking-[-0.025em] text-[#141413]">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#6B6963]">
                    {project.summary}
                  </p>
                </div>

                {/* Stack & Trigger */}
                <div className="mt-7 pt-5 border-t border-[#E2E0D8] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#F5F4F0] px-2 py-1 font-mono text-[11px] text-[#141413]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="rounded-md bg-[#F5F4F0] px-2 py-1 font-mono text-[11px] text-[#6B6963]">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project.id)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 font-mono text-xs font-medium text-[#F5F4F0] transition-colors hover:bg-[#D94E34] cursor-pointer"
                  >
                    <span>Inspect Spec</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectDetailModal
            project={activeProject}
            reduceMotion={reduceMotion}
            onClose={() => onSelectProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectDetailModal({
  project,
  reduceMotion,
  onClose,
}: {
  project: ProjectItem;
  reduceMotion: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/50 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2E0D8] bg-[#FFFFFF] text-[#141413]"
      >
        {/* Solid Tactical Header Bar */}
        <div
          className="flex items-center justify-between px-6 py-4 text-[#F5F4F0]"
          style={{ backgroundColor: project.accentColor }}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-semibold">
              {project.code}
            </span>
            <span className="font-mono text-xs opacity-80">
              {project.timeframe}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project detail modal"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#141413]/20 text-[#F5F4F0] hover:bg-[#141413]/40 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#6B6963]">
              {project.subtitle}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-[-0.03em]"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#6B6963]">
              {project.summary}
            </p>
          </div>

          {/* Key Highlights */}
          <div className="rounded-xl border border-[#E2E0D8] bg-[#F5F4F0] p-5">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#141413] font-semibold">
              Key Deliverables
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#141413]">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accentColor }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture Breakdown */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E2E0D8] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B6963]">
                Frontend &amp; UX
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#141413]">
                {project.architectureNotes.frontendAndUx}
              </p>
            </div>
            <div className="rounded-xl border border-[#E2E0D8] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B6963]">
                Backend &amp; Data
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#141413]">
                {project.architectureNotes.backendAndData}
              </p>
            </div>
            <div className="rounded-xl border border-[#E2E0D8] p-4 sm:col-span-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#6B6963]">
                Deployment &amp; Reliability
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#141413]">
                {project.architectureNotes.deploymentAndReliability}
              </p>
            </div>
          </div>

          {/* Stack & External Repo */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E0D8] pt-5">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#E2E0D8] bg-[#F5F4F0] px-2.5 py-1 font-mono text-[11px] text-[#141413]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-4 py-2 font-mono text-xs font-medium text-[#F5F4F0] hover:bg-[#D94E34] transition-colors"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
