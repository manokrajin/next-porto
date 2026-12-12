"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Sun,
  Moon,
  Volume2,
  VolumeX,
  Github,
  Linkedin,
  Mail,
  Gamepad2,
  UtensilsCrossed,
  MapPin,
  Briefcase,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PROFILE, SPONGE_FACTS, PATRICK_FACTS } from "@/data/portfolio";
import { playBounce } from "@/lib/sound";

import reefHeroImg from "@/assets/images/reef_hero_lagoon_1795102125506.jpg";

const SPONGEBOB_IMG = "/assets/aistudio/image_c49d0158.png";
const PATRICK_IMG = "/assets/aistudio/image_625c0759.png";

interface HeroReefStageProps {
  isNight: boolean;
  onToggleTheme: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  bubblesPopped: number;
}

export default function HeroReefStage({
  isNight,
  onToggleTheme,
  soundEnabled,
  onToggleSound,
  bubblesPopped,
}: HeroReefStageProps) {
  const [activeBuddy, setActiveBuddy] = useState<"sponge" | "patrick">("sponge");
  const [spongeIdx, setSpongeIdx] = useState(0);
  const [patrickIdx, setPatrickIdx] = useState(0);
  const [bounceCount, setBounceCount] = useState(0);

  const handleBuddyTap = (buddy: "sponge" | "patrick") => {
    playBounce(soundEnabled);
    setActiveBuddy(buddy);
    setBounceCount((c) => c + 1);
    if (buddy === "sponge") {
      setSpongeIdx((i) => (i + 1) % SPONGE_FACTS.length);
    } else {
      setPatrickIdx((i) => (i + 1) % PATRICK_FACTS.length);
    }
  };

  const currentSpeech =
    activeBuddy === "sponge"
      ? SPONGE_FACTS[spongeIdx]
      : PATRICK_FACTS[patrickIdx];

  return (
    <section id="top" className="relative pt-5 pb-8 sm:pt-10 sm:pb-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Hero Grid (items-stretch for balanced height) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Real Identity, Bio Intro, Links & Reef Controls */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between rounded-3xl border border-border bg-card/95 p-5 sm:p-8 shadow-sm"
          >
            <div className="space-y-5 sm:space-y-6">
              {/* Real Profile Portrait & Identity */}
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="relative h-14 w-14 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-reef-yellow bg-secondary shadow-sm">
                  <Image
                    src={PROFILE.avatar}
                    alt={PROFILE.fullName}
                    fill
                    sizes="80px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                    priority
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-reef-teal dark:text-reef-cyan truncate">
                    {PROFILE.nickname} · {PROFILE.location}
                  </p>
                  <p className="text-xs sm:text-base font-semibold text-muted-foreground">
                    {PROFILE.role}
                  </p>
                </div>
              </div>

              {/* Balanced Display Headline */}
              <div className="space-y-3">
                <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.85rem] font-extrabold leading-[1.12] tracking-tight text-foreground [text-wrap:balance]">
                  {PROFILE.fullName}
                </h1>
                <p className="text-sm sm:text-base leading-relaxed text-muted-foreground max-w-[58ch]">
                  Welcome to my Bikini Bottom reef portfolio. I bridge national
                  food logistics at{" "}
                  <span className="font-semibold text-foreground">
                    Perum Bulog
                  </span>{" "}
                  with production{" "}
                  <span className="font-semibold text-foreground">
                    Flutter mobile apps
                  </span>
                  —pop the floating bubbles, test animated app deliveries at the
                  Order Board, or play a quick round in the Arcade.
                </p>
              </div>

              {/* Primary Portfolio Actions */}
              <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-reef-teal px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:bg-cyan-700 dark:bg-reef-cyan dark:text-reef-ink dark:hover:bg-sky-300 whitespace-nowrap min-h-[44px]"
                >
                  <UtensilsCrossed className="h-4 w-4 shrink-0" />
                  <span>Open Order Board</span>
                </a>
                <a
                  href="#arcade"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-secondary/70 px-5 py-2.5 text-sm font-bold text-foreground transition-transform duration-150 hover:-translate-y-0.5 hover:bg-secondary whitespace-nowrap min-h-[44px]"
                >
                  <Gamepad2 className="h-4 w-4 shrink-0 text-reef-coral dark:text-reef-coral-glow" />
                  <span>Play Mini-Games</span>
                </a>
              </div>

              {/* Direct Contact Links */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs sm:text-sm font-semibold text-muted-foreground">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors whitespace-nowrap"
                >
                  <Github className="h-4 w-4 shrink-0" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors whitespace-nowrap"
                >
                  <Linkedin className="h-4 w-4 shrink-0" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.links.email}
                  className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors min-w-0"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span className="truncate">{PROFILE.links.emailDisplay}</span>
                </a>
              </div>
            </div>

            {/* Hero Reef Toolbar: Day/Night Toggle, Sound FX Toggle, Popped Bubbles */}
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-border pt-5">
              <div
                className="grid grid-cols-2 sm:inline-flex items-center rounded-xl bg-secondary p-1"
                role="group"
                aria-label="Reef time of day"
              >
                <button
                  type="button"
                  onClick={() => isNight && onToggleTheme()}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 sm:py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    !isNight
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Sun className="h-3.5 w-3.5 text-amber-500" />
                  <span>Day Reef</span>
                </button>
                <button
                  type="button"
                  onClick={() => !isNight && onToggleTheme()}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 sm:py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                    isNight
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Moon className="h-3.5 w-3.5 text-sky-400" />
                  <span>Night Reef</span>
                </button>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <button
                  type="button"
                  onClick={onToggleSound}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-secondary/60 px-3 py-2 sm:py-1.5 text-xs font-bold text-foreground hover:bg-secondary transition-colors whitespace-nowrap"
                  aria-label={soundEnabled ? "Mute reef sounds" : "Enable reef sounds"}
                >
                  {soundEnabled ? (
                    <Volume2 className="h-3.5 w-3.5 text-reef-teal dark:text-reef-cyan" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5 text-muted-foreground" />
                  )}
                  <span>{soundEnabled ? "Sound On" : "Sound Muted"}</span>
                </button>

                <span className="font-mono text-xs font-semibold tabular-nums text-muted-foreground whitespace-nowrap">
                  Bubbles: {bubblesPopped}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Sunlit Bikini Bottom Reef Stage */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative min-h-[360px] sm:min-h-[410px] lg:min-h-full overflow-hidden rounded-3xl border border-border bg-cyan-900 shadow-sm flex flex-col justify-between"
          >
            {/* Lagoon Backdrop Artwork */}
            <Image
              src={reefHeroImg}
              alt="Sunlit Bikini Bottom underwater lagoon with pineapple house and dome rock"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-cover transition-all duration-700 ${
                isNight ? "brightness-[0.58] saturate-125 hue-rotate-[12deg]" : "brightness-100"
              }`}
              referrerPolicy="no-referrer"
              priority
            />

            {/* Measured Contrast Scrim */}
            <div
              className={`absolute inset-0 transition-colors duration-700 ${
                isNight
                  ? "bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-sky-950/30"
                  : "bg-gradient-to-t from-[#082538]/90 via-[#082538]/25 to-transparent"
              }`}
            />

            {/* Top Speech Bubble from Active Character */}
            <div className="relative z-10 p-4 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeBuddy}-${bounceCount}`}
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="max-w-md rounded-2xl border border-white/25 bg-white/95 dark:bg-slate-900/95 p-3.5 sm:p-4 shadow-md backdrop-blur-sm"
                >
                  <p className="text-[11px] sm:text-xs font-bold text-reef-teal dark:text-reef-yellow-glow mb-1">
                    {activeBuddy === "sponge"
                      ? "SpongeBob · Tap characters to chat"
                      : "Patrick · Tap characters to chat"}
                  </p>
                  <p className="text-xs sm:text-sm font-medium leading-snug text-slate-900 dark:text-slate-100">
                    &ldquo;{currentSpeech}&rdquo;
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Interactive SpongeBob & Patrick Duo (Responsive 2-Col Grid) */}
            <div className="relative z-10 p-4 sm:p-6 grid grid-cols-2 gap-3 sm:gap-4 items-stretch">
              {/* SpongeBob Button */}
              <motion.button
                type="button"
                onClick={() => handleBuddyTap("sponge")}
                whileHover={{ y: -6, rotate: -2, scale: 1.03 }}
                whileTap={{ scale: 0.94, y: 2 }}
                animate={{
                  y: activeBuddy === "sponge" ? [0, -6, 0] : 0,
                }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col sm:flex-row items-center gap-2 sm:gap-3 rounded-2xl border-2 border-reef-yellow bg-slate-950/75 p-2.5 sm:p-3 text-center sm:text-left backdrop-blur-md transition-colors hover:bg-slate-950/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-reef-yellow"
              >
                <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl border-2 border-reef-yellow bg-white shadow-sm">
                  <Image
                    src={SPONGEBOB_IMG}
                    alt="SpongeBob SquarePants"
                    fill
                    sizes="80px"
                    className="object-contain p-1"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block font-display text-sm sm:text-base font-extrabold text-reef-yellow-glow truncate">
                    SpongeBob
                  </span>
                  <span className="block text-[11px] sm:text-xs font-medium text-sky-100/90">
                    Tap for Flutter facts
                  </span>
                </div>
              </motion.button>

              {/* Patrick Button */}
              <motion.button
                type="button"
                onClick={() => handleBuddyTap("patrick")}
                whileHover={{ y: -6, rotate: 2, scale: 1.03 }}
                whileTap={{ scale: 0.94, y: 2 }}
                animate={{
                  y: activeBuddy === "patrick" ? [0, -6, 0] : 0,
                }}
                transition={{ duration: 0.35 }}
                className="group flex flex-col sm:flex-row items-center gap-2 sm:gap-3 rounded-2xl border-2 border-reef-coral bg-slate-950/75 p-2.5 sm:p-3 text-center sm:text-left backdrop-blur-md transition-colors hover:bg-slate-950/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-reef-coral"
              >
                <div className="relative h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl border-2 border-reef-coral bg-white shadow-sm">
                  <Image
                    src={PATRICK_IMG}
                    alt="Patrick Star"
                    fill
                    sizes="80px"
                    className="object-contain p-1"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block font-display text-sm sm:text-base font-extrabold text-rose-300 truncate">
                    Patrick
                  </span>
                  <span className="block text-[11px] sm:text-xs font-medium text-sky-100/90">
                    Tap for reef trivia
                  </span>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Proof Metrics Strip Below Hero Split (Clean 2x2 on Mobile, 4x1 on Desktop) */}
        <div className="mt-5 sm:mt-6 grid grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-2xl border border-border shadow-sm overflow-hidden">
          <div className="bg-card/95 p-4 sm:p-5 flex items-center gap-3">
            <Smartphone className="h-5 w-5 text-reef-teal dark:text-reef-cyan shrink-0" />
            <div className="min-w-0">
              <p className="font-mono text-lg sm:text-2xl font-bold tabular-nums text-foreground">
                4+
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-muted-foreground truncate">
                Live Google Play Apps
              </p>
            </div>
          </div>

          <div className="bg-card/95 p-4 sm:p-5 flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-amber-500 dark:text-reef-yellow-glow shrink-0" />
            <div className="min-w-0">
              <p className="font-mono text-lg sm:text-2xl font-bold tabular-nums text-foreground">
                3+ Yrs
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-muted-foreground truncate">
                Tech &amp; Logistics Impact
              </p>
            </div>
          </div>

          <div className="bg-card/95 p-4 sm:p-5 flex items-center gap-3">
            <Briefcase className="h-5 w-5 text-reef-coral dark:text-reef-coral-glow shrink-0" />
            <div className="min-w-0">
              <p className="font-display text-base sm:text-xl font-bold text-foreground truncate">
                Perum Bulog
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-muted-foreground truncate">
                Staff Pemasaran · SPHP
              </p>
            </div>
          </div>

          <div className="bg-card/95 p-4 sm:p-5 flex items-center gap-3">
            <MapPin className="h-5 w-5 text-reef-teal dark:text-reef-cyan shrink-0" />
            <div className="min-w-0">
              <p className="font-display text-base sm:text-xl font-bold text-foreground truncate">
                {PROFILE.location}
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-muted-foreground truncate">
                National Food Supply
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
