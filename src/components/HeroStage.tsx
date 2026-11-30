"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolioData";
import { useMotionPreference } from "./MotionContext";
import { ThreePortfolioCanvas } from "./ThreePortfolioCanvas";

const projectIndexAt = (progress: number) => {
  const storyStart = 0.14;
  if (progress <= storyStart) return 0;
  return Math.min(PROJECTS.length - 1, Math.floor(((progress - storyStart) / (1 - storyStart)) * PROJECTS.length));
};

export function HeroStage({ onSelectProject }: { onSelectProject: (projectId: string) => void }) {
  const { reduceMotion } = useMotionPreference();
  const stageRef = useRef<HTMLElement>(null);
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [projectPanelVisible, setProjectPanelVisible] = useState(false);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start start", "end end"] });
  const introOpacity = useTransform(scrollYProgress, [0, 0.1, 0.19], [1, 1, 0]);
  const introY = useTransform(scrollYProgress, [0.08, 0.2], [0, -24]);
  const caseOpacity = useTransform(scrollYProgress, [0.12, 0.22], [0, 1]);
  const caseY = useTransform(scrollYProgress, [0.12, 0.24], [18, 0]);

  useEffect(() => scrollYProgress.on("change", (progress) => {
    const nextProject = projectIndexAt(progress);
    const panelVisible = progress >= 0.16;
    setActiveProjectIndex((current) => current === nextProject ? current : nextProject);
    setProjectPanelVisible((visible) => visible === panelVisible ? visible : panelVisible);
  }), [scrollYProgress]);

  const activeProject = PROJECTS[activeProjectIndex];
  const handleProjectFocus = (index: number) => {
    setActiveProjectIndex(index);
    setProjectPanelVisible(true);
  };

  return (
    <section ref={stageRef} className="relative h-[480vh] border-b hairline bg-[var(--paper)]" aria-label="Interactive selected work">
      <div className="sticky top-0 h-screen overflow-hidden pt-[68px]">
        <div className="mx-auto grid h-full min-h-0 max-w-[1440px] grid-rows-[47%_53%] px-5 sm:px-10 lg:grid-cols-[.86fr_1.14fr] lg:grid-rows-1">
          <div className="relative z-20 min-h-0 lg:h-full">
            <motion.div aria-hidden={projectPanelVisible} style={reduceMotion ? { opacity: introOpacity, pointerEvents: projectPanelVisible ? "none" : "auto" } : { opacity: introOpacity, y: introY, pointerEvents: projectPanelVisible ? "none" : "auto" }} className="absolute inset-0 flex flex-col justify-center pr-3 lg:pr-10">
              <p className="font-mono text-[9px] uppercase tracking-[.2em] text-[var(--muted)] sm:text-[10px]">{PROFILE.eyebrow}</p>
              <h1 className="mt-4 text-[clamp(3.5rem,11vw,8.8rem)] font-semibold leading-[.82] tracking-[-.085em] lg:mt-6">{PROFILE.headline}</h1>
              <p className="mt-5 max-w-[450px] text-sm leading-relaxed text-[var(--muted)] sm:mt-7 sm:text-base lg:text-lg">{PROFILE.subheadline}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-9">
                <a tabIndex={projectPanelVisible ? -1 : 0} href="#work" className="soft-button inline-flex items-center gap-3 bg-[var(--ink)] px-5 py-3 font-mono text-[10px] uppercase tracking-[.14em] text-[var(--paper)] hover:bg-[var(--signal)]">Explore the work <ArrowDown size={14} /></a>
                <span className="font-mono text-[9px] uppercase tracking-[.12em] text-[var(--muted)]">{PROFILE.location}</span>
              </div>
            </motion.div>

            <motion.div aria-hidden={!projectPanelVisible} style={reduceMotion ? { opacity: caseOpacity, pointerEvents: projectPanelVisible ? "auto" : "none" } : { opacity: caseOpacity, y: caseY, pointerEvents: projectPanelVisible ? "auto" : "none" }} className="absolute inset-0 flex flex-col justify-center pr-3 lg:pr-16">
              <motion.div key={activeProject.id} initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }} aria-live="polite" aria-atomic="true">
                <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[.18em] text-[var(--muted)]">
                  <span className="text-[var(--signal)]">{activeProject.code}</span>
                  <span className="h-px w-7 bg-[var(--line)]" />
                  <span>{activeProject.timeframe}</span>
                </div>
                <p className="mt-5 font-mono text-[9px] uppercase tracking-[.16em] text-[var(--muted)]">{activeProject.subtitle}</p>
                <h2 className="mt-3 max-w-[600px] text-[clamp(2.5rem,6.2vw,6rem)] font-semibold leading-[.9] tracking-[-.075em]">{activeProject.shortTitle}</h2>
                <p className="mt-5 max-w-[430px] text-sm leading-relaxed text-[var(--muted)] sm:mt-7 sm:text-base">{activeProject.summary}</p>
                <div className="mt-5 flex flex-wrap gap-x-3 gap-y-2 sm:mt-7">{activeProject.stack.slice(0, 4).map((tool) => <span key={tool} className="font-mono text-[9px] uppercase tracking-[.08em] text-[var(--muted)]">{tool}</span>)}</div>
                <div className="mt-6 flex items-center gap-5 sm:mt-9">
                  <button tabIndex={projectPanelVisible ? 0 : -1} type="button" onClick={() => onSelectProject(activeProject.id)} className="soft-button inline-flex items-center gap-3 border border-[var(--line)] bg-white/50 px-5 py-3 font-mono text-[10px] uppercase tracking-[.14em] hover:border-[var(--ink)]">Open case study <ArrowUpRight size={14} /></button>
                  <span className="font-mono text-[9px] tabular-nums text-[var(--muted)]">0{activeProjectIndex + 1} <span className="px-1">/</span> 0{PROJECTS.length}</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className="relative min-h-0 -mx-5 sm:-mx-10 lg:mx-0 lg:h-full">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden border-l hairline lg:block" />
            <div className="absolute left-5 top-3 z-10 font-mono text-[9px] uppercase tracking-[.16em] text-[var(--muted)] sm:left-10 lg:left-6 lg:top-7">Scroll to compose <span className="text-[var(--signal)]">↘</span></div>
            <ThreePortfolioCanvas projects={PROJECTS} activeIndex={activeProjectIndex} reduceMotion={reduceMotion} onActiveChange={handleProjectFocus} onProjectSelect={onSelectProject} />
          </div>
        </div>
      </div>
    </section>
  );
}
