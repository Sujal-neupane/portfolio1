"use client";

import React from "react";
import { useMotionPreference } from "./MotionContext";
import { PROFILE } from "@/data/portfolioData";

export function Header() {
  const { reduceMotion, toggleReduceMotion } = useMotionPreference();

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#F5F4F0]/95 border-b border-[#E2E0D8]">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-4 sm:px-8">
        <a
          href="#"
          className="flex items-center gap-3 text-[#141413] group"
          aria-label="Sujal Neupane home"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center bg-[#141413] text-[#F5F4F0] font-mono text-[11px] font-semibold tracking-tight transition-transform duration-200 group-hover:scale-95"
          >
            SN
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.02em]">
            {PROFILE.name}
          </span>
        </a>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleReduceMotion}
            aria-pressed={reduceMotion}
            className={`inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-mono transition-colors cursor-pointer ${
              reduceMotion
                ? "border-[#141413] bg-[#141413] text-[#F5F4F0]"
                : "border-[#E2E0D8] bg-[#FFFFFF] text-[#6B6963] hover:border-[#141413] hover:text-[#141413]"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                reduceMotion ? "bg-[#D94E34]" : "bg-[#6B6963]"
              }`}
            />
            <span className="hidden xs:inline sm:inline">Reduce Motion</span>
            <span className="sm:hidden">Motion</span>
          </button>

          <a
            href="#contact"
            className="inline-flex h-9 items-center justify-center rounded-full bg-[#141413] px-4 sm:px-5 text-xs sm:text-[13px] font-medium text-[#F5F4F0] transition-colors hover:bg-[#D94E34]"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </header>
  );
}
