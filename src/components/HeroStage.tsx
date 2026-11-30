"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { FLOATING_BADGE_CARDS, PROFILE } from "@/data/portfolioData";
import { useMotionPreference } from "./MotionContext";
import { Phone3DCanvas } from "./Phone3DCanvas";

interface HeroStageProps {
  onSelectProject: (projectId: string) => void;
}

export function HeroStage({ onSelectProject }: HeroStageProps) {
  const { reduceMotion } = useMotionPreference();
  const stageRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      scrollProgressRef.current = latest;
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Hero center copy fades & lifts as the 3D phone rises into center stage
  const copyOpacity = useTransform(scrollYProgress, [0, 0.28], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0, 0.3], [0, -48]);

  // Subtle scroll cue indicator at bottom
  const cueOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <section
      ref={stageRef}
      className="relative h-[220vh] md:h-[245vh] bg-[#F5F4F0]"
      aria-label="Hero and interactive 3D identity pass"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden pt-16">
        {/* Subtle Swiss Hairline Grid Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-[1360px] border-x border-[#E2E0D8]/60"
        />

        {/* Floating Peripheral Tactile Badge Cards (Desktop lg+) */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
          {FLOATING_BADGE_CARDS.map((card) => (
            <FloatingCard
              key={card.id}
              card={card}
              scrollYProgress={scrollYProgress}
              reduceMotion={reduceMotion}
              onClick={() => onSelectProject(card.projectId)}
            />
          ))}
        </div>

        {/* Center Hero Copy */}
        <motion.div
          style={reduceMotion ? undefined : { opacity: copyOpacity, y: copyY }}
          className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-5 pt-10 sm:pt-14 md:pt-16 text-center"
        >
          <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#6B6963]">
            {PROFILE.eyebrow}
          </p>

          <h1 className="mt-4 text-[clamp(2.85rem,7.5vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[#141413]">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-lg text-[15px] sm:text-[17px] leading-[1.55] text-[#6B6963]">
            {PROFILE.subheadline}
          </p>

          <div className="mt-7 flex items-center gap-3">
            <a
              href="#work"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#141413] px-6 text-sm font-medium text-[#F5F4F0] transition-colors hover:bg-[#D94E34]"
            >
              <span>Explore Work</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        {/* Rising 3D Phone Centerpiece */}
        <div className="pointer-events-none absolute inset-x-0 top-16 bottom-0 z-30">
          <Phone3DCanvas
            scrollProgressRef={scrollProgressRef}
            reduceMotion={reduceMotion}
            onInspectRole={() => {
              const workEl = document.getElementById("work");
              if (workEl) {
                workEl.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
              }
            }}
          />
        </div>

        {/* Bottom Scroll Cue */}
        <motion.div
          style={reduceMotion ? undefined : { opacity: cueOpacity }}
          className="pointer-events-none absolute bottom-5 left-6 z-20 hidden sm:flex items-center gap-2 font-mono text-[11px] text-[#6B6963]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#141413]" />
          <span>SCROLL TO RAISE &amp; FLIP PASS</span>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingCard({
  card,
  scrollYProgress,
  reduceMotion,
  onClick,
}: {
  card: (typeof FLOATING_BADGE_CARDS)[number];
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
  reduceMotion: boolean;
  onClick: () => void;
}) {
  const y = useTransform(scrollYProgress, [0, 1], [0, card.parallaxSpeed]);
  const opacity = useTransform(scrollYProgress, [0, 0.72, 0.95], [1, 1, 0.15]);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      style={
        reduceMotion
          ? { rotate: card.initialRotate }
          : { y, opacity, rotate: card.initialRotate }
      }
      whileHover={
        reduceMotion
          ? undefined
          : {
              scale: 1.04,
              rotate: 0,
              y: -4,
              transition: { type: "spring", stiffness: 320, damping: 22 },
            }
      }
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      className={`pointer-events-auto absolute ${card.positionClass} w-[184px] text-left cursor-pointer group`}
      aria-label={`Inspect ${card.title} project`}
    >
      {/* Physical Lanyard Metallic/Matte Clip */}
      <div className="mx-auto flex flex-col items-center">
        <div className="h-3 w-1.5 rounded-t-sm bg-[#6B6963]" />
        <div className="h-2.5 w-8 rounded-t-md border border-[#141413]/20 bg-[#D4D1C8]" />
      </div>

      {/* Tactile Badge Card */}
      <div className="overflow-hidden rounded-xl border border-[#E2E0D8] bg-[#FFFFFF] shadow-[0_8px_20px_-10px_rgba(20,20,19,0.14)] transition-colors group-hover:border-[#141413]">
        {/* Solid Color Header */}
        <div
          className="flex items-center justify-between px-3 py-2 text-[#F5F4F0]"
          style={{ backgroundColor: card.accentColor }}
        >
          <span className="font-mono text-[10px] font-semibold tracking-wider">
            PASS #{card.code}
          </span>
          <span className="h-2 w-5 rounded-full bg-[#F5F4F0]/25" />
        </div>

        {/* Crisp Card Body */}
        <div className="p-3">
          <p className="text-sm font-bold tracking-[-0.02em] text-[#141413]">
            {card.title}
          </p>
          <p className="mt-1 font-mono text-[10px] text-[#6B6963]">
            {card.role}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
