"use client";

import { useState, useEffect, useCallback } from "react";
import { Github, Linkedin, Mail, Download, ArrowUp } from "lucide-react";
import { PROFILE, ProjectId } from "@/data/portfolio";
import { playBounce } from "@/lib/sound";

import ReefAtmosphere from "@/components/reef/ReefAtmosphere";
import TopNavBar from "@/components/reef/TopNavBar";
import HeroReefStage from "@/components/reef/HeroReefStage";
import KrustyOrderBoard from "@/components/reef/KrustyOrderBoard";
import BikiniBottomArcade from "@/components/reef/BikiniBottomArcade";
import AboutSkillsExperience from "@/components/reef/AboutSkillsExperience";

export default function PortfolioShell() {
  const [isNight, setIsNight] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [bubblesPopped, setBubblesPopped] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("top");
  const [selectedProjectId, setSelectedProjectId] =
    useState<ProjectId>("myrpk");

  // Restore saved theme & bubble count safely on client mount
  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem("manokrajin_reef_theme");
      if (savedTheme === "night") {
        setIsNight(true);
      }
      const savedBubbles = window.localStorage.getItem(
        "manokrajin_bubbles_popped"
      );
      if (savedBubbles) {
        const parsed = parseInt(savedBubbles, 10);
        if (!Number.isNaN(parsed)) setBubblesPopped(parsed);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    if (isNight) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    try {
      window.localStorage.setItem(
        "manokrajin_reef_theme",
        isNight ? "night" : "day"
      );
    } catch {
      // Ignore storage write errors
    }
  }, [isNight]);

  const handleToggleTheme = useCallback(() => {
    playBounce(soundEnabled);
    setIsNight((prev) => !prev);
  }, [soundEnabled]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playBounce(true);
      return next;
    });
  }, []);

  const handleBubblePop = useCallback(() => {
    setBubblesPopped((prev) => {
      const next = prev + 1;
      try {
        window.localStorage.setItem("manokrajin_bubbles_popped", String(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const handleJumpToProject = useCallback((projectId: ProjectId) => {
    setSelectedProjectId(projectId);
    const el = document.getElementById("projects");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div
      className={`min-h-screen relative transition-colors duration-500 ${
        isNight ? "reef-canvas-night" : "reef-canvas-day"
      }`}
    >
      {/* Ambient Sunbeams / Bioluminescence & Click-to-Pop Bubbles */}
      <ReefAtmosphere
        isNight={isNight}
        soundEnabled={soundEnabled}
        onBubblePop={handleBubblePop}
      />

      {/* Main Content Layer */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <TopNavBar
          activeSection={activeSection}
          onActiveSectionChange={setActiveSection}
          soundEnabled={soundEnabled}
        />

        <main className="flex-1">
          <HeroReefStage
            isNight={isNight}
            onToggleTheme={handleToggleTheme}
            soundEnabled={soundEnabled}
            onToggleSound={handleToggleSound}
            bubblesPopped={bubblesPopped}
          />

          <KrustyOrderBoard
            selectedProjectId={selectedProjectId}
            onSelectProject={setSelectedProjectId}
            soundEnabled={soundEnabled}
            isNight={isNight}
          />

          <BikiniBottomArcade soundEnabled={soundEnabled} />

          <AboutSkillsExperience
            soundEnabled={soundEnabled}
            onJumpToProject={handleJumpToProject}
          />
        </main>

        {/* Clean Footer */}
        <footer className="border-t border-border bg-card/85 backdrop-blur-sm">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="font-display text-base font-extrabold text-foreground">
                {PROFILE.fullName} ({PROFILE.nickname})
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                &copy; 2026 {PROFILE.fullName}. {PROFILE.role} ·{" "}
                {PROFILE.location}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm font-semibold text-muted-foreground">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.links.email}
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Mail className="h-4 w-4" />
                <span>Email</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Resume</span>
              </a>
              <a
                href="#top"
                className="inline-flex items-center gap-1 text-reef-teal dark:text-reef-cyan hover:underline"
              >
                <ArrowUp className="h-4 w-4" />
                <span>Top</span>
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
