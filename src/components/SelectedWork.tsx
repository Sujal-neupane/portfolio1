"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/portfolioData";

export function SelectedWork({ selectedProjectId, onSelectProject }: { selectedProjectId: string | null; onSelectProject: (id: string | null) => void }) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const projects = useMemo(() => activeCategory === "All" ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(activeCategory)), [activeCategory]);
  const active = PROJECTS.find((p) => p.id === selectedProjectId);
  return (
    <section id="work" className="border-b hairline bg-[var(--paper)] py-28 sm:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[var(--signal)]">01 / Selected work</p>
            <p className="mt-5 max-w-[210px] text-sm leading-relaxed text-[var(--muted)]">A selection of products, platforms, and infrastructure shipped from idea to release.</p>
            <div className="mt-10 flex flex-wrap gap-x-4 gap-y-2 lg:block">
              {PROJECT_CATEGORIES.map((category) => <button key={category} type="button" onClick={() => setActiveCategory(category)} className={`mr-4 mb-2 font-mono text-[10px] uppercase tracking-[.12em] transition-colors ${activeCategory === category ? "text-[var(--ink)] underline underline-offset-4" : "text-[var(--muted)] hover:text-[var(--ink)]"}`}>{category}</button>)}
            </div>
          </div>
          <div>
            <h2 className="max-w-4xl text-[clamp(2.8rem,6vw,6.8rem)] font-semibold leading-[.88] tracking-[-.07em]">Built to be used.<br /><span className="text-[var(--muted)]">Designed to last.</span></h2>
            <div className="mt-20 divide-y hairline border-y">
              {projects.map((project, index) => <article key={project.id} className="group grid gap-6 py-8 transition-colors hover:bg-[var(--paper-strong)] sm:grid-cols-[72px_1fr_auto] sm:items-start sm:px-4">
                <span className="font-mono text-[11px] text-[var(--muted)]">0{index + 1}</span>
                <div><div className="flex flex-wrap items-center gap-x-4 gap-y-2"><h3 className="text-2xl font-medium tracking-[-.04em] sm:text-4xl">{project.shortTitle}</h3><span className="font-mono text-[10px] uppercase tracking-[.12em] text-[var(--muted)]">{project.timeframe}</span></div><p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">{project.summary}</p><div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">{project.stack.slice(0, 5).map((tech) => <span key={tech} className="font-mono text-[10px] uppercase tracking-[.08em] text-[var(--muted)]">{tech}</span>)}</div></div>
                <button type="button" onClick={() => onSelectProject(project.id)} className="soft-button inline-flex items-center gap-2 justify-self-start border border-[var(--line)] px-4 py-2 font-mono text-[10px] uppercase tracking-[.12em] text-[var(--ink)] hover:border-[var(--ink)] sm:justify-self-end">Read case <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></button>
              </article>)}
            </div>
          </div>
        </div>
      </div>
      {active && <ProjectDetailModal project={active} onClose={() => onSelectProject(null)} />}
    </section>
  );
}

function ProjectDetailModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  return <div className="fixed inset-0 z-50 overflow-y-auto bg-[var(--ink)]/70 p-4 sm:p-10" role="dialog" aria-modal="true" onClick={onClose}>
    <div className="mx-auto max-w-3xl bg-[var(--paper)]" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center justify-between bg-[var(--ink)] px-6 py-5 text-[var(--paper)]"><span className="font-mono text-[10px] uppercase tracking-[.16em]">{project.code} / {project.timeframe}</span><button type="button" onClick={onClose} aria-label="Close"><X size={18} /></button></div>
      <div className="p-6 sm:p-12"><p className="font-mono text-[10px] uppercase tracking-[.16em] text-[var(--signal)]">{project.subtitle}</p><h3 className="mt-4 text-4xl font-semibold leading-none tracking-[-.06em] sm:text-6xl">{project.title}</h3><p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)]">{project.summary}</p><div className="mt-12 grid gap-px bg-[var(--line)] sm:grid-cols-2">{project.highlights.map((item, i) => <div key={item} className="bg-[var(--paper)] p-5"><span className="font-mono text-[10px] text-[var(--signal)]">0{i + 1}</span><p className="mt-3 text-sm leading-relaxed">{item}</p></div>)}</div><div className="mt-12 border-t hairline pt-6"><p className="font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)]">Tools</p><p className="mt-3 text-sm text-[var(--muted)]">{project.stack.join(" / ")}</p></div></div>
    </div>
  </div>;
}
