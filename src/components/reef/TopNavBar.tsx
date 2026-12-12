"use client";

import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import ScrollChaseProgress from "@/components/reef/ScrollChaseProgress";

const NAV_LINKS = [
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "arcade", label: "Arcade", href: "#arcade" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
];

interface TopNavBarProps {
  activeSection: string;
  onActiveSectionChange: (sectionId: string) => void;
  soundEnabled: boolean;
}

export default function TopNavBar({
  activeSection,
  onActiveSectionChange,
  soundEnabled,
}: TopNavBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-card/90 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-3 sm:gap-6 md:gap-8 px-3 sm:px-6 lg:px-8">
        {/* Zone 1: Single Wordmark */}
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-foreground hover:text-reef-teal dark:hover:text-reef-yellow-glow transition-colors whitespace-nowrap shrink-0"
        >
          Manokrajin
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-muted-foreground"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:bg-reef-teal dark:after:bg-reef-yellow-glow after:transition-all ${
                  isActive
                    ? "text-foreground after:w-full"
                    : "hover:text-foreground after:w-0 hover:after:w-full"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl bg-reef-yellow px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold text-reef-ink shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:bg-amber-300 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span className="sm:hidden">Resume</span>
            <span className="hidden sm:inline">Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-xl border border-border bg-card p-2 text-foreground hover:bg-secondary transition-colors min-h-[40px] min-w-[40px]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* SpongeBob & Patrick Jellyfish Chase Scroll Progress Bar */}
      <ScrollChaseProgress
        activeSection={activeSection}
        onActiveSectionChange={onActiveSectionChange}
        soundEnabled={soundEnabled}
      />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border bg-card px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-secondary text-foreground font-bold"
                      : "text-foreground hover:bg-secondary"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
