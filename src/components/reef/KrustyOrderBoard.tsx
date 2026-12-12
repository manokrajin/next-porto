"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ExternalLink,
  Play,
  RotateCcw,
  Bell,
  CheckCircle2,
  Truck,
  ShoppingBag,
  Receipt,
  MapPin,
  Package,
  Printer,
  Navigation,
  Sparkles,
} from "lucide-react";
import { PROJECTS, PortfolioProject, ProjectId } from "@/data/portfolio";
import { playOrderBell, playBounce, playSuccess } from "@/lib/sound";

import krustyCounterImg from "@/assets/images/krusty_order_counter_1795101988369.jpg";

interface KrustyOrderBoardProps {
  selectedProjectId: ProjectId;
  onSelectProject: (id: ProjectId) => void;
  soundEnabled: boolean;
  isNight: boolean;
}

export default function KrustyOrderBoard({
  selectedProjectId,
  onSelectProject,
  soundEnabled,
  isNight,
}: KrustyOrderBoardProps) {
  const [activeStep, setActiveStep] = useState<number>(0); // 0 = idle, 1..3 = steps
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [completedCount, setCompletedCount] = useState<Record<ProjectId, number>>({
    myrpk: 0,
    "pos-myrpk": 0,
    banpang: 0,
    "klik-sphp": 0,
  });
  const timersRef = useRef<number[]>([]);

  const selectedProject: PortfolioProject =
    PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[0];

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Reset step cleanly when switching projects
  const handleSelectTicket = (id: ProjectId, autoRun = false) => {
    clearTimers();
    setIsAutoPlaying(false);
    onSelectProject(id);
    playOrderBell(soundEnabled);

    if (autoRun) {
      setActiveStep(0);
      runAutoDelivery(id);
    } else {
      setActiveStep(1);
    }
  };

  const runAutoDelivery = (targetId: ProjectId) => {
    clearTimers();
    setIsAutoPlaying(true);
    setActiveStep(1);
    playBounce(soundEnabled);

    const t1 = window.setTimeout(() => {
      setActiveStep(2);
      playBounce(soundEnabled);
    }, 950);

    const t2 = window.setTimeout(() => {
      setActiveStep(3);
      playSuccess(soundEnabled);
      setIsAutoPlaying(false);
      setCompletedCount((prev) => ({
        ...prev,
        [targetId]: prev[targetId] + 1,
      }));
    }, 2000);

    timersRef.current = [t1, t2];
  };

  const handleManualStep = (stepNumber: number) => {
    clearTimers();
    setIsAutoPlaying(false);
    setActiveStep(stepNumber);
    if (stepNumber === 3) {
      playSuccess(soundEnabled);
      setCompletedCount((prev) => ({
        ...prev,
        [selectedProject.id]: prev[selectedProject.id] + 1,
      }));
    } else {
      playBounce(soundEnabled);
    }
  };

  const handleResetStage = () => {
    clearTimers();
    setIsAutoPlaying(false);
    setActiveStep(0);
    playOrderBell(soundEnabled);
  };

  const deliveryPercent = activeStep === 0 ? 12 : activeStep === 1 ? 38 : activeStep === 2 ? 72 : 100;

  return (
    <section id="projects" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <p className="text-sm font-bold text-reef-teal dark:text-reef-cyan">
              Featured Production Apps · Krusty Krab Order Board
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground [text-wrap:balance]">
              Four Live Google Play Apps, Ready at the Counter
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md">
            Every order ticket shows real production details and links directly
            to Google Play. Select any ticket to play its animated delivery preview.
          </p>
        </div>

        {/* Order Ticket Rail (All 4 Apps Always Visible & Scannable) */}
        <div className="relative mb-8">
          {/* Nautical Steel Ticket Rail */}
          <div
            aria-hidden="true"
            className="hidden lg:block h-2.5 w-full rounded-full bg-gradient-to-r from-amber-700 via-amber-500 to-amber-700 dark:from-amber-800 dark:via-amber-600 dark:to-amber-800 shadow-inner mb-[-10px] relative z-10"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
            {PROJECTS.map((project, idx) => {
              const isSelected = project.id === selectedProject.id;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -5 }}
                  className={`relative flex flex-col justify-between rounded-2xl border transition-all duration-200 p-5 ${
                    isSelected
                      ? "border-reef-teal dark:border-reef-yellow-glow bg-card shadow-lg ring-2 ring-reef-teal/20 dark:ring-reef-yellow-glow/25"
                      : "border-border bg-card/95 shadow-sm hover:border-reef-teal/60 dark:hover:border-reef-cyan/60"
                  }`}
                >
                  {/* Ticket Pin Circle */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:block mx-auto -mt-8 mb-3 h-4 w-4 rounded-full border-2 ${
                      isSelected
                        ? "border-reef-ink bg-reef-yellow"
                        : "border-amber-800 bg-amber-200 dark:bg-amber-700"
                    }`}
                  />

                  <div>
                    {/* Quiet Typographic Metadata Header (Zero Pills) */}
                    <div className="flex items-center justify-between gap-2 text-xs font-mono font-semibold text-muted-foreground mb-2">
                      <span>
                        Order {project.ticketNumber} · {project.status}
                      </span>
                      <span className="text-reef-teal dark:text-reef-cyan">
                        {project.shortTag}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-extrabold text-foreground mb-2">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-muted-foreground mb-4">
                      {project.description}
                    </p>

                    {/* Clean Unboxed Tech Stack with Typographic Separators */}
                    <p className="text-xs font-medium text-foreground/80 leading-relaxed mb-5">
                      {project.tech.join(" · ")}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-border">
                    <button
                      type="button"
                      onClick={() => handleSelectTicket(project.id, true)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? "bg-reef-yellow text-reef-ink hover:bg-amber-300"
                          : "bg-secondary text-foreground hover:bg-reef-yellow hover:text-reef-ink"
                      }`}
                    >
                      <Play className="h-3.5 w-3.5 shrink-0" />
                      <span>Preview Delivery</span>
                    </button>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-reef-teal dark:text-reef-cyan hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Play Store</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Interactive Animated Serving Counter Stage */}
        <div className="relative overflow-hidden rounded-3xl border border-border bg-slate-900 shadow-md">
          {/* Nautical Diner Backdrop Artwork */}
          <Image
            src={krustyCounterImg}
            alt="Nautical wooden undersea serving counter with portholes"
            fill
            sizes="(max-width: 1200px) 100vw, 1152px"
            className={`object-cover transition-all duration-700 ${
              isNight ? "brightness-[0.38] saturate-110" : "brightness-[0.48]"
            }`}
            referrerPolicy="no-referrer"
          />

          {/* Measured Dark Scrim for High Contrast Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#071826]/92 via-[#092033]/84 to-[#071826]/88" />

          <div className="relative z-10 p-4 sm:p-8 text-white">
            {/* Stage Top Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/15">
              <div>
                <p className="font-mono text-[11px] sm:text-xs font-semibold text-reef-yellow-glow">
                  Active Serving Window · Order {selectedProject.ticketNumber} ·{" "}
                  {selectedProject.summaryMetric}
                </p>
                <h3 className="font-display text-xl sm:text-3xl font-extrabold text-white mt-1">
                  {selectedProject.title} Delivery Preview
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => runAutoDelivery(selectedProject.id)}
                  disabled={isAutoPlaying}
                  className="inline-flex items-center gap-2 rounded-xl bg-reef-yellow px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-reef-ink shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-amber-300 disabled:opacity-60 whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <Bell className="h-4 w-4 shrink-0" />
                  <span>{isAutoPlaying ? "Delivering..." : "Run Auto Delivery"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetStage}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <RotateCcw className="h-3.5 w-3.5 shrink-0" />
                  <span>Reset</span>
                </button>

                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sky-300/40 bg-sky-400/15 px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-bold text-sky-200 hover:bg-sky-400/25 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                >
                  <span>Open Live App</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>
            </div>

            {/* Playable Counter Track + App-Specific Animation */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 items-center">
              {/* Interactive Step Controls (Left 5 cols) */}
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-semibold text-sky-200/90">
                  Click any step below to trigger its animation manually:
                </p>
                {selectedProject.deliverySteps.map((step, i) => {
                  const stepNum = i + 1;
                  const isDone = activeStep >= stepNum;
                  const isCurrent = activeStep === stepNum;
                  return (
                    <button
                      key={step.actionLabel}
                      type="button"
                      onClick={() => handleManualStep(stepNum)}
                      className={`w-full text-left rounded-2xl border p-4 transition-all duration-200 ${
                        isCurrent
                          ? "border-reef-yellow-glow bg-white/15 shadow-md"
                          : isDone
                          ? "border-emerald-400/50 bg-emerald-500/10 hover:bg-emerald-500/15"
                          : "border-white/15 bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-display text-sm sm:text-base font-bold text-white">
                          {stepNum}. {step.actionLabel}
                        </span>
                        {isDone ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
                        ) : (
                          <span className="font-mono text-xs text-sky-200/70">
                            Tap
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-sky-100/85 leading-snug">
                        {step.detail}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Animated Visual Delivery Theater (Right 7 cols) */}
              <div className="lg:col-span-7 rounded-2xl border border-white/15 bg-slate-950/65 p-5 sm:p-6 backdrop-blur-md">
                <div className="flex items-center justify-between text-xs font-mono text-sky-200 mb-4">
                  <span>
                    Stage:{" "}
                    {activeStep === 0
                      ? "Waiting for Order"
                      : activeStep === 1
                      ? "Order Prepared"
                      : activeStep === 2
                      ? "Processing & Syncing"
                      : "Delivered Successfully"}
                  </span>
                  <span className="tabular-nums">
                    Completed runs: {completedCount[selectedProject.id]}
                  </span>
                </div>

                {/* App-Specific Playable Visual Scene */}
                <div className="relative min-h-[215px] sm:min-h-[220px] overflow-hidden rounded-xl border border-white/15 bg-gradient-to-b from-cyan-950/80 to-slate-900/90 p-4 flex flex-col justify-between gap-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${selectedProject.id}-${activeStep}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col sm:flex-row items-start justify-between gap-3"
                    >
                      <div>
                        <p className="font-display text-lg font-extrabold text-reef-yellow-glow">
                          {selectedProject.id === "myrpk" &&
                            (activeStep === 0
                              ? "RPK Storefront Ready"
                              : activeStep === 1
                              ? "Cart Loaded: 20x SPHP Rice 5kg"
                              : activeStep === 2
                              ? "Payment Confirmed · Firebase Synced"
                              : "Delivered to RPK Partner Store!")}
                          {selectedProject.id === "pos-myrpk" &&
                            (activeStep === 0
                              ? "POS Register Standby"
                              : activeStep === 1
                              ? "Scanned: Rice 5kg + Cooking Oil"
                              : activeStep === 2
                              ? "Saved Offline to Hive DB"
                              : "Thermal Receipt Printed!")}
                          {selectedProject.id === "banpang" &&
                            (activeStep === 0
                              ? "Field Aid Route Standby"
                              : activeStep === 1
                              ? "GPS Locked: -6.2088, 106.8456"
                              : activeStep === 2
                              ? "Food Aid Handover Logged in Drift DB"
                              : "Beneficiary Report Verified & Synced!")}
                          {selectedProject.id === "klik-sphp" &&
                            (activeStep === 0
                              ? "SPHP Warehouse Queue Open"
                              : activeStep === 1
                              ? "Allocation Selected: 50 Rice Packs"
                              : activeStep === 2
                              ? "Riverpod Stock Updated · Datadog OK"
                              : "SPHP Crates Dispatched Across Reef!")}
                        </p>
                        <p className="text-xs text-sky-100/80 mt-1">
                          Stack: {selectedProject.tech.join(" · ")}
                        </p>
                      </div>

                      {/* Animated App-Specific Visual Prop */}
                      {selectedProject.id === "pos-myrpk" && activeStep >= 2 && (
                        <motion.div
                          initial={{ y: 24, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ type: "spring", stiffness: 260, damping: 18 }}
                          className="rounded-lg bg-amber-50 px-3 py-2 text-[11px] font-mono text-slate-900 shadow-md shrink-0"
                        >
                          <div className="flex items-center gap-1 font-bold border-b border-dashed border-slate-400 pb-1 mb-1">
                            <Printer className="h-3 w-3" />
                            <span>POS myRPK</span>
                          </div>
                          <div>SPHP 5kg x2</div>
                          <div className="font-bold mt-0.5">PAID · SYNCED</div>
                        </motion.div>
                      )}

                      {selectedProject.id === "banpang" && activeStep >= 1 && (
                        <motion.div
                          initial={{ scale: 0.6, rotate: -10 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 300, damping: 16 }}
                          className="rounded-lg border border-emerald-400/50 bg-emerald-500/20 px-3 py-2 text-xs font-mono text-emerald-200 shrink-0 flex items-center gap-1.5"
                        >
                          <Navigation className="h-3.5 w-3.5" />
                          <span>{activeStep === 3 ? "PROOF VERIFIED" : "GPS ACTIVE"}</span>
                        </motion.div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Animated Delivery Track Across the Reef */}
                  <div className="relative pt-6">
                    <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-reef-yellow via-amber-300 to-emerald-400"
                        animate={{ width: `${deliveryPercent}%` }}
                        transition={{ type: "spring", stiffness: 120, damping: 20 }}
                      />
                    </div>

                    {/* Moving Vehicle / Icon Sprite */}
                    <motion.div
                      animate={{
                        left:
                          activeStep === 0
                            ? "9%"
                            : activeStep === 1
                            ? "35%"
                            : activeStep === 2
                            ? "66%"
                            : "90%",
                        y: activeStep > 0 && activeStep < 3 ? [0, -5, 0] : 0,
                      }}
                      transition={{
                        left: { type: "spring", stiffness: 110, damping: 18 },
                        y: { repeat: activeStep > 0 && activeStep < 3 ? Infinity : 0, duration: 0.45 },
                      }}
                      className="absolute -top-2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-xl border-2 border-reef-ink bg-reef-yellow text-reef-ink shadow-lg"
                    >
                      {selectedProject.id === "myrpk" && <ShoppingBag className="h-5 w-5" />}
                      {selectedProject.id === "pos-myrpk" && <Receipt className="h-5 w-5" />}
                      {selectedProject.id === "banpang" && <Truck className="h-5 w-5" />}
                      {selectedProject.id === "klik-sphp" && <Package className="h-5 w-5" />}
                    </motion.div>

                    {/* Route Waypoints */}
                    <div className="mt-3 flex items-center justify-between text-[11px] font-mono text-sky-200/80">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-reef-yellow-glow" />
                        Bulog Hub
                      </span>
                      <span>Processing</span>
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="h-3 w-3 text-emerald-300" />
                        Delivered
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
