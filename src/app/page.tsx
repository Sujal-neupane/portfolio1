"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroStage } from "@/components/HeroStage";
import { SelectedWork } from "@/components/SelectedWork";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  return (
    <div id="top" className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <Header />
      <main>
        <HeroStage onSelectProject={setSelectedProjectId} />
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
