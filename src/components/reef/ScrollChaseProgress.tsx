"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Sparkles, Check } from "lucide-react";
import { playBubblePop } from "@/lib/sound";

const SPONGEBOB_IMG = "/assets/aistudio/image_c49d0158.png";
const PATRICK_IMG = "/assets/aistudio/image_625c0759.png";

export interface ReefSectionMilestone {
  id: string;
  label: string;
}

export const REEF_SECTIONS: ReefSectionMilestone[] = [
  { id: "top", label: "Lagoon" },
  { id: "projects", label: "Projects" },
  { id: "arcade", label: "Arcade" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
];

interface ScrollChaseProgressProps {
  activeSection: string;
  onActiveSectionChange: (sectionId: string) => void;
  soundEnabled: boolean;
}

export default function ScrollChaseProgress({
  activeSection,
  onActiveSectionChange,
  soundEnabled,
}: ScrollChaseProgressProps) {
  const { scrollYProgress } = useScroll();
  const [scrollPct, setScrollPct] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const lastScrollYRef = useRef(0);
  const scrollIdleTimerRef = useRef<number | null>(null);

  // Smooth spring for progress bar & SpongeBob
  const spongeProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.4,
  });

  // Slightly bouncier, trailing spring for Patrick so he comically plays catch-up
  const patrickProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 16,
    mass: 0.75,
  });

  // Snappier spring for the zippy Jellyfish staying just ahead
  const jellyProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 24,
    mass: 0.3,
  });

  // Map 0..1 progress to track positions keeping all 3 characters cleanly inside mobile & desktop bounds
  const patrickLeft = useTransform(patrickProgress, [0, 1], ["4%", "75%"]);
  const spongeLeft = useTransform(spongeProgress, [0, 1], ["11%", "84%"]);
  const jellyLeft = useTransform(jellyProgress, [0, 1], ["19%", "94%"]);
  const fillScaleX = useTransform(spongeProgress, [0, 1], [0.08, 1]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, Math.round((currentY / docHeight) * 100)))
          : 0;
      setScrollPct(pct);

      if (Math.abs(currentY - lastScrollYRef.current) > 2) {
        setFacingLeft(currentY < lastScrollYRef.current);
        lastScrollYRef.current = currentY;
      }

      setIsScrolling(true);
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
      scrollIdleTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
      }, 180);

      const anchorY = currentY + window.innerHeight * 0.32;
      let currentId = REEF_SECTIONS[0].id;

      if (pct >= 97) {
        currentId = REEF_SECTIONS[REEF_SECTIONS.length - 1].id;
      } else {
        for (const sec of REEF_SECTIONS) {
          const el = document.getElementById(sec.id);
          if (el) {
            const top = el.getBoundingClientRect().top + currentY;
            if (anchorY >= top) {
              currentId = sec.id;
            }
          }
        }
      }

      onActiveSectionChange(currentId);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (scrollIdleTimerRef.current !== null) {
        window.clearTimeout(scrollIdleTimerRef.current);
      }
    };
  }, [onActiveSectionChange]);

  const handleJump = (sectionId: string) => {
    playBubblePop(soundEnabled);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeLabel =
    REEF_SECTIONS.find((s) => s.id === activeSection)?.label ?? "Lagoon";
  const isCaught = scrollPct >= 96;

  return (
    <div
      aria-label="Portfolio scroll progress and section locator"
      className="border-t border-border/70 bg-secondary/60 dark:bg-slate-950/70 backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-6 lg:px-8 py-1 sm:py-1.5">
        <div className="flex items-center gap-2.5 sm:gap-4">
          {/* Current Location Label */}
          <div className="flex items-center gap-1.5 shrink-0 min-w-[86px] sm:min-w-[130px]">
            <span className="font-mono text-[11px] font-bold tabular-nums text-reef-teal dark:text-reef-cyan">
              {scrollPct}%
            </span>
            <span aria-hidden="true" className="text-muted-foreground/60 text-xs">
              ·
            </span>
            <span className="font-display text-[11px] sm:text-xs font-extrabold text-foreground truncate max-w-[62px] sm:max-w-none">
              {activeLabel}
            </span>
          </div>

          {/* Interactive Chase Track */}
          <div className="relative flex-1 h-7 sm:h-8 flex items-center select-none overflow-visible">
            {/* Ocean Current Track Rail */}
            <div className="relative h-2 w-full rounded-full bg-border/90 dark:bg-slate-800 overflow-hidden">
              <motion.div
                style={{ scaleX: fillScaleX, transformOrigin: "left" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-reef-teal via-sky-400 to-reef-yellow dark:from-sky-500 dark:via-reef-cyan dark:to-reef-yellow-glow"
              />
            </div>

            {/* Clickable Section Waypoint Markers (Tablet & Desktop) */}
            <div className="hidden sm:flex absolute inset-x-0 top-1/2 -translate-y-1/2 items-center justify-between px-[3%] pointer-events-none">
              {REEF_SECTIONS.map((sec) => {
                const isCurrent = sec.id === activeSection;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleJump(sec.id)}
                    title={`Jump to ${sec.label}`}
                    aria-label={`Jump to ${sec.label}`}
                    className={`pointer-events-auto h-2.5 w-2.5 rounded-full border transition-transform hover:scale-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      isCurrent
                        ? "border-reef-ink bg-reef-yellow scale-125"
                        : "border-border bg-card/90 hover:border-reef-teal"
                    }`}
                  />
                );
              })}
            </div>

            {/* PATRICK Chasing Behind with Rubber-Band Lag */}
            <motion.div
              style={{ left: patrickLeft }}
              animate={{
                y: isScrolling ? [-1, -5, -1] : [0, -2, 0],
                rotate: isScrolling ? (facingLeft ? -10 : 10) : 0,
              }}
              transition={{
                y: {
                  duration: isScrolling ? 0.3 : 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                rotate: { duration: 0.2 },
              }}
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-10"
              aria-hidden="true"
            >
              <div
                className={`relative h-6 w-6 sm:h-7 sm:w-7 overflow-hidden rounded-full border-2 border-reef-coral bg-white p-0.5 shadow-sm transition-transform duration-150 ${
                  facingLeft ? "-scale-x-100" : "scale-x-100"
                }`}
              >
                <Image
                  src={PATRICK_IMG}
                  alt=""
                  fill
                  sizes="28px"
                  className="object-contain p-0.5"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            {/* SPONGEBOB Leading the Chase */}
            <motion.div
              style={{ left: spongeLeft }}
              animate={{
                y: isScrolling ? [-1, -6, -1] : [0, -3, 0],
                rotate: isScrolling ? (facingLeft ? -12 : 12) : 0,
              }}
              transition={{
                y: {
                  duration: isScrolling ? 0.24 : 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                rotate: { duration: 0.18 },
              }}
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20"
              aria-hidden="true"
            >
              <div
                className={`relative h-7 w-7 sm:h-8 sm:w-8 overflow-hidden rounded-full border-2 border-reef-yellow bg-white p-0.5 shadow-md transition-transform duration-150 ${
                  facingLeft ? "-scale-x-100" : "scale-x-100"
                }`}
              >
                <Image
                  src={SPONGEBOB_IMG}
                  alt=""
                  fill
                  sizes="32px"
                  className="object-contain p-0.5"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>

            {/* JELLYFISH Bobbing Ahead (Gets Caught at 96%+) */}
            <motion.div
              style={{ left: jellyLeft }}
              animate={
                isCaught
                  ? { y: [0, -4, 0], scale: [1, 1.15, 1] }
                  : { y: [-2.5, 2.5, -2.5], rotate: [-6, 6, -6] }
              }
              transition={{
                duration: isCaught ? 0.8 : 1.15,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 flex flex-col items-center"
              aria-hidden="true"
            >
              <span
                className={`flex h-4 w-5 sm:h-5 sm:w-6 items-center justify-center rounded-t-full rounded-b-md border shadow-sm transition-colors ${
                  isCaught
                    ? "border-amber-200 bg-gradient-to-b from-amber-300 to-amber-500 text-reef-ink"
                    : "border-rose-200 bg-gradient-to-b from-pink-400 to-reef-coral text-white"
                }`}
              >
                {isCaught ? (
                  <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3 stroke-[3]" />
                ) : (
                  <Sparkles className="h-2 w-2 sm:h-2.5 sm:w-2.5" />
                )}
              </span>
              <span className="flex gap-0.5 -mt-0.5">
                <span className="h-1.5 w-0.5 rounded-full bg-pink-300" />
                <span className="h-2 w-0.5 rounded-full bg-rose-300" />
                <span className="h-1.5 w-0.5 rounded-full bg-pink-300" />
              </span>
            </motion.div>
          </div>

          {/* Right Status Text (Desktop) */}
          <span className="hidden lg:inline-block font-mono text-[11px] font-semibold text-muted-foreground whitespace-nowrap shrink-0">
            {isCaught ? "Jellyfish caught!" : "Chasing jellyfish..."}
          </span>
        </div>
      </div>
    </div>
  );
}
