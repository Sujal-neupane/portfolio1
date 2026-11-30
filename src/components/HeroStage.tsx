"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE, ROLE_SPECIALTIES } from "@/data/portfolioData";
import { useMotionPreference } from "./MotionContext";
import { Phone3DCanvas } from "./Phone3DCanvas";

export function HeroStage({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const { reduceMotion } = useMotionPreference();
  const stageRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const [scrollRoleIndex, setScrollRoleIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start start", "end end"] });
  const titleY = useTransform(scrollYProgress, [0, .35], [0, -72]);
  const titleOpacity = useTransform(scrollYProgress, [0, .3], [1, 0]);
  const revealOpacity = useTransform(scrollYProgress, [0.22, 0.34, 0.78, 0.9], [0, 1, 1, 0]);
  const revealY = useTransform(scrollYProgress, [0.22, 0.36, 0.82, 0.92], [14, 0, 0, -10]);

  useEffect(() => scrollYProgress.on("change", (value) => {
    progressRef.current = value;
    const nextRole = Math.min(Math.floor(value * ROLE_SPECIALTIES.length), ROLE_SPECIALTIES.length - 1);
    setScrollRoleIndex((current) => current === nextRole ? current : nextRole);
  }), [scrollYProgress]);

  return (
    <section ref={stageRef} className="relative h-[210vh] border-b hairline bg-[var(--paper)]" aria-label="Introduction">
      <div className="sticky top-0 h-screen overflow-hidden pt-[68px]">
        <div className="mx-auto grid h-full max-w-[1440px] grid-cols-1 px-5 sm:px-10 lg:grid-cols-[1fr_1.15fr]">
          <motion.div style={reduceMotion ? undefined : { y: titleY, opacity: titleOpacity }} className="relative z-10 flex flex-col justify-center pb-24 lg:pb-8">
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[var(--muted)]">{PROFILE.eyebrow}</p>
            <h1 className="mt-5 max-w-[680px] text-[clamp(4rem,10vw,9.5rem)] font-semibold leading-[.82] tracking-[-.08em]">{PROFILE.headline}</h1>
            <p className="mt-8 max-w-[480px] text-base leading-relaxed text-[var(--muted)] sm:text-lg">{PROFILE.subheadline}</p>
            <div className="mt-10 flex items-center gap-6">
              <a href="#work" className="soft-button inline-flex items-center gap-3 bg-[var(--ink)] px-5 py-3 font-mono text-[10px] uppercase tracking-[.15em] text-[var(--paper)] hover:bg-[var(--signal)]">See the work <ArrowDown size={14} /></a>
              <span className="font-mono text-[10px] uppercase tracking-[.14em] text-[var(--muted)]">Based in {PROFILE.location}</span>
            </div>
          </motion.div>
          <div className="relative -mx-5 min-h-[560px] sm:-mx-10 lg:mx-0">
            <div className="absolute inset-y-0 left-1/2 w-px bg-[var(--line)]" aria-hidden="true" />
            <div className="absolute right-0 top-10 hidden font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)] lg:block [writing-mode:vertical-rl]">Scroll to inspect ↓</div>
            <Phone3DCanvas scrollProgressRef={progressRef} reduceMotion={reduceMotion} scrollRoleIndex={scrollRoleIndex} onInspectRole={() => document.getElementById("work")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" })} />
            <div className="absolute bottom-8 left-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)] sm:left-10 lg:left-0"><span className="h-px w-10 bg-[var(--ink)]" /> Interactive identity pass <ArrowUpRight size={13} /></div>
          </div>
        </div>
        <motion.aside style={reduceMotion ? undefined : { opacity: revealOpacity, y: revealY }} className="pointer-events-none absolute bottom-24 left-5 z-30 max-w-[250px] border-l-2 border-[var(--signal)] bg-[var(--paper)]/95 py-2 pl-4 pr-3 sm:left-10 lg:left-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]">
          <p className="font-mono text-[9px] uppercase tracking-[.16em] text-[var(--muted)]">Scroll changes the lens</p>
          <p className="mt-1 text-sm font-medium tracking-tight">{ROLE_SPECIALTIES[scrollRoleIndex].title}</p>
        </motion.aside>
      </div>
    </section>
  );
}
