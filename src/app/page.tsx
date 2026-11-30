"use client";

import React, { useState } from "react";
import { Header } from "@/components/Header";
import { HeroStage } from "@/components/HeroStage";
import { SelectedWork } from "@/components/SelectedWork";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const handleSelectFloatingProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    const workEl = document.getElementById("work");
    if (workEl) {
      workEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F4F0] text-[#141413]">
      <Header />
      <main>
        <HeroStage onSelectProject={handleSelectFloatingProject} />
        <SelectedWork
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />
        <ExperienceSection />
      </main>
      <ContactFooter />
    </div>
  );
}
