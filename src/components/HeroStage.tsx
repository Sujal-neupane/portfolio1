"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import { useMotionPreference } from "./MotionContext";
import { Phone3DCanvas } from "./Phone3DCanvas";

export function HeroStage({ onSelectProject }: { onSelectProject: (id: string) => void }) {
  const { reduceMotion } = useMotionPreference();
  const stageRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ["start start", "end end"] });
  const titleY = useTransform(scrollYProgress, [0, .35], [0, -72]);
  const titleOpacity = useTransform(scrollYProgress, [0, .3], [1, 0]);

  useEffect(() => scrollYProgress.on("change", (value) => { progressRef.current = value; }), [scrollYProgress]);

  return (
    <section ref={stageRef} className="relative h-[210vh] border-b hairline bg-[var(--paper)]" aria-label="Introduction">
      <div className="sticky top-0 h-screen overflow-hidden pt-[68px]">
        <div className="mx-auto grid h-full max-w-[1440px] grid-cols-1 px-5 sm:px-10 lg:grid-cols-[1fr_1.15fr]">
          <motion.div style={reduceMotion ? undefined : { y: titleY, opacity: titleOpacity }} className="relative z-10 flex flex-col justify-center pb-24 lg:pb-8">
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-[var(--muted)]">{PROFILE.eyebrow}</p>
            <h1 className="mt-5 max-w-[680px] text-[clamp(4rem,10vw,9.5rem)] font-semibold leading-[.82] tracking-[-.08em]">{PROFILE.headline}</h1>
            <p className="mt-8 max-w-[480px] text-base leading-relaxed text-[var(--muted)] sm:text-lg">{PROFILE.subheadline}</p>
            <div className="mt-10 flex items-center gap-6">
              <a href="#work" className="inline-flex items-center gap-3 bg-[var(--ink)] px-5 py-3 font-mono text-[10px] uppercase tracking-[.15em] text-[var(--paper)] transition-colors hover:bg-[var(--signal)]">See the work <ArrowDown size={14} /></a>
              <span className="font-mono text-[10px] uppercase tracking-[.14em] text-[var(--muted)]">Based in {PROFILE.location}</span>
            </div>
          </motion.div>
          <div className="relative -mx-5 min-h-[560px] sm:-mx-10 lg:mx-0">
            <div className="absolute inset-y-0 left-1/2 w-px bg-[var(--line)]" aria-hidden="true" />
            <div className="absolute right-0 top-10 hidden font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)] lg:block [writing-mode:vertical-rl]">Scroll to inspect ↓</div>
            <Phone3DCanvas scrollProgressRef={progressRef} reduceMotion={reduceMotion} onInspectRole={() => document.getElementById("work")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" })} />
            <div className="absolute bottom-8 left-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.16em] text-[var(--muted)] sm:left-10 lg:left-0"><span className="h-px w-10 bg-[var(--ink)]" /> Interactive identity pass <ArrowUpRight size={13} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
