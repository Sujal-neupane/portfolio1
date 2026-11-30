"use client";

import { useMotionPreference } from "./MotionContext";
import { PROFILE } from "@/data/portfolioData";

export function Header() {
  const { reduceMotion, toggleReduceMotion } = useMotionPreference();
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b hairline bg-[var(--paper)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-5 sm:px-10">
        <a href="#top" className="flex items-center gap-3 text-sm font-semibold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center bg-[var(--ink)] font-mono text-[10px] text-[var(--paper)]">SN</span>
          <span>{PROFILE.name}</span>
        </a>
        <nav className="hidden items-center gap-8 font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)] sm:flex">
          <a className="transition-colors hover:text-[var(--ink)]" href="#work">Work</a>
          <a className="transition-colors hover:text-[var(--ink)]" href="#about">About</a>
          <a className="transition-colors hover:text-[var(--ink)]" href="#contact">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <button type="button" onClick={toggleReduceMotion} aria-pressed={reduceMotion} className="font-mono text-[10px] uppercase tracking-[.12em] text-[var(--muted)] transition-colors hover:text-[var(--ink)]">Motion {reduceMotion ? "off" : "on"}</button>
          <a href="#contact" className="bg-[var(--ink)] px-4 py-2 font-mono text-[10px] uppercase tracking-[.12em] text-[var(--paper)] transition-colors hover:bg-[var(--signal)]">Start a project</a>
        </div>
      </div>
    </header>
  );
}
