"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Smartphone,
  Code2,
  Database,
  Palette,
  Globe,
  GitBranch,
  MapPin,
  Calendar,
  Briefcase,
  ArrowUpRight,
  Download,
} from "lucide-react";
import {
  PROFILE,
  SKILLS,
  EXPERIENCE,
  PROJECTS,
  PortfolioSkill,
  ProjectId,
} from "@/data/portfolio";
import { playBounce } from "@/lib/sound";

interface AboutSkillsExperienceProps {
  soundEnabled: boolean;
  onJumpToProject: (id: ProjectId) => void;
}

function SkillIcon({ iconKey }: { iconKey: PortfolioSkill["iconKey"] }) {
  const cls = "h-5 w-5 text-reef-teal dark:text-reef-cyan";
  switch (iconKey) {
    case "smartphone":
      return <Smartphone className={cls} />;
    case "code":
      return <Code2 className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "globe":
      return <Globe className={cls} />;
    case "git":
      return <GitBranch className={cls} />;
  }
}

export default function AboutSkillsExperience({
  soundEnabled,
  onJumpToProject,
}: AboutSkillsExperienceProps) {
  const [activeSkillId, setActiveSkillId] = useState<string>(SKILLS[0].id);
  const [activeExpId, setActiveExpId] = useState<string>(EXPERIENCE[0].id);

  const selectedSkill =
    SKILLS.find((s) => s.id === activeSkillId) ?? SKILLS[0];

  const matchingProjects = PROJECTS.filter((p) =>
    selectedSkill.usedIn.includes(p.id)
  );

  return (
    <div className="space-y-16 pb-16">
      {/* ABOUT ME SECTION */}
      <section id="about" className="pt-4">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-border bg-card/95 p-6 sm:p-10 shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-4">
                <p className="text-sm font-bold text-reef-teal dark:text-reef-cyan">
                  About Me
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground [text-wrap:balance]">
                  My Journey in Sales, Logistics &amp; Tech
                </h2>

                <div className="space-y-2.5 pt-2 text-sm font-semibold text-muted-foreground">
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-reef-coral dark:text-reef-coral-glow shrink-0" />
                    <span>{PROFILE.location}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-4 w-4 text-reef-teal dark:text-reef-cyan shrink-0" />
                    <span>{PROFILE.yearsExperience}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="h-4 w-4 text-amber-500 dark:text-reef-yellow-glow shrink-0" />
                    <span>{PROFILE.currentCompany} · SPHP Program</span>
                  </div>
                </div>

                <div className="pt-3">
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/70 px-4 py-2.5 text-sm font-bold text-foreground hover:bg-reef-yellow hover:text-reef-ink transition-colors whitespace-nowrap"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    <span>View Full Resume PDF</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-5 text-base leading-relaxed text-foreground/90">
                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p key={index} className="max-w-[68ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS & TECHNOLOGIES SECTION */}
      <section id="skills">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <p className="text-sm font-bold text-reef-teal dark:text-reef-cyan">
                Skills &amp; Technologies
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground [text-wrap:balance]">
                Reef Workbench &amp; Core Stack
              </h2>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              Tap any skill tile to see how it powers my live Perum Bulog apps
              and jump straight to its delivery preview.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILLS.map((skill, index) => {
              const isSelected = skill.id === selectedSkill.id;
              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    playBounce(soundEnabled);
                    setActiveSkillId(skill.id);
                  }}
                  className={`text-left rounded-2xl border p-5 transition-all duration-200 ${
                    isSelected
                      ? "border-reef-teal dark:border-reef-yellow-glow bg-card shadow-md ring-2 ring-reef-teal/15 dark:ring-reef-yellow-glow/20"
                      : "border-border bg-card/90 shadow-sm hover:border-reef-teal/50"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary">
                      <SkillIcon iconKey={skill.iconKey} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      {skill.level}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-foreground mb-1">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-snug">
                    {skill.reefNote}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Skill-to-Project Bridge Strip */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-border bg-card/90 px-5 py-4">
            <div className="text-sm text-muted-foreground">
              <span className="font-bold text-foreground">
                {selectedSkill.name}
              </span>{" "}
              is deployed in{" "}
              <span className="font-mono font-semibold text-foreground tabular-nums">
                {matchingProjects.length}
              </span>{" "}
              live apps:
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {matchingProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    playBounce(soundEnabled);
                    onJumpToProject(project.id);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl bg-secondary px-3 py-1.5 text-xs font-bold text-foreground hover:bg-reef-yellow hover:text-reef-ink transition-colors whitespace-nowrap"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WORK EXPERIENCE SECTION */}
      <section id="experience">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-8">
            <p className="text-sm font-bold text-reef-teal dark:text-reef-cyan">
              Work Experience
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground [text-wrap:balance]">
              Professional Journey &amp; Milestones
            </h2>
          </div>

          <div className="space-y-4">
            {EXPERIENCE.map((exp, idx) => {
              const isFocused = exp.id === activeExpId;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  onClick={() => {
                    playBounce(soundEnabled);
                    setActiveExpId(exp.id);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      playBounce(soundEnabled);
                      setActiveExpId(exp.id);
                    }
                  }}
                  className={`cursor-pointer rounded-2xl border p-6 transition-all duration-200 ${
                    isFocused
                      ? "border-reef-teal dark:border-reef-yellow-glow bg-card shadow-md"
                      : "border-border bg-card/90 shadow-sm hover:border-reef-teal/50"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-foreground">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-bold text-reef-teal dark:text-reef-cyan">
                        {exp.company} · {exp.highlight}
                      </p>
                    </div>
                    <span className="font-mono text-xs sm:text-sm font-semibold tabular-nums text-muted-foreground whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-muted-foreground max-w-[75ch]">
                    {exp.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
