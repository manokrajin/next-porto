"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Play,
  RotateCcw,
  Trophy,
  Timer,
  Flame,
  Sparkles,
  Zap,
  Utensils,
} from "lucide-react";
import {
  playJellyCatch,
  playZap,
  playSuccess,
  playBounce,
  playOrderBell,
} from "@/lib/sound";

type ActiveGame = "jellyfish" | "flipper";
type GameState = "TITLE_MENU" | "PLAYING" | "GAME_OVER";

interface JellyEntity {
  id: number;
  x: number; // % 8..88
  y: number; // % 12..80
  vx: number;
  vy: number;
  kind: "pink" | "golden" | "zappy";
  skillLabel: string;
}

interface PopToast {
  id: number;
  x: number;
  y: number;
  text: string;
  tone: "good" | "golden" | "bad";
}

const SKILL_REVEALS = [
  "Flutter",
  "Dart",
  "Firebase",
  "Riverpod",
  "Hive DB",
  "Drift DB",
  "SPHP Ops",
  "myRPK",
  "POS myRPK",
  "Banpang",
  "Klik SPHP",
  "UI/UX",
];

const FLIP_ORDERS = [
  "myRPK Rice Bundle",
  "POS Receipt Stack",
  "Banpang Aid Crate",
  "Klik SPHP Order",
  "Krabby Reef Special",
];

interface BikiniBottomArcadeProps {
  soundEnabled: boolean;
}

export default function BikiniBottomArcade({
  soundEnabled,
}: BikiniBottomArcadeProps) {
  const [activeGame, setActiveGame] = useState<ActiveGame>("jellyfish");
  const [gameState, setGameState] = useState<GameState>("TITLE_MENU");

  // Shared HUD metrics
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [highScores, setHighScores] = useState<{ jellyfish: number; flipper: number }>({
    jellyfish: 0,
    flipper: 0,
  });

  // Jellyfish Catcher state
  const [jellies, setJellies] = useState<JellyEntity[]>([]);
  const [popToasts, setPopToasts] = useState<PopToast[]>([]);
  const [netPos, setNetPos] = useState<{ x: number; y: number } | null>(null);
  const [caughtCount, setCaughtCount] = useState(0);

  // Grill Flipper state
  const [gaugePos, setGaugePos] = useState(50); // 0..100
  const [currentOrderIdx, setCurrentOrderIdx] = useState(0);
  const [flipFeedback, setFlipFeedback] = useState<string>("Hit the golden zone to flip!");
  const [flippedStack, setFlippedStack] = useState(0);
  const [pattyJumpKey, setPattyJumpKey] = useState(0);

  const gaugeRef = useRef(50);
  const gaugeDirRef = useRef(1);
  const rafRef = useRef<number | null>(null);
  const scoreRef = useRef(0);

  // Load persisted high scores on mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("manokrajin_reef_scores");
      if (saved) {
        const parsed = JSON.parse(saved);
        setHighScores({
          jellyfish: Number(parsed.jellyfish) || 0,
          flipper: Number(parsed.flipper) || 0,
        });
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  const persistHighScore = useCallback((game: ActiveGame, finalScore: number) => {
    setHighScores((prev) => {
      if (finalScore <= prev[game]) return prev;
      const updated = { ...prev, [game]: finalScore };
      try {
        window.localStorage.setItem("manokrajin_reef_scores", JSON.stringify(updated));
      } catch {
        // Ignore storage write errors
      }
      return updated;
    });
  }, []);

  const createJelly = useCallback((seedOffset = 0): JellyEntity => {
    const roll = Math.random();
    const kind: JellyEntity["kind"] =
      roll > 0.82 ? "golden" : roll < 0.2 ? "zappy" : "pink";
    return {
      id: Date.now() + Math.floor(Math.random() * 100000) + seedOffset,
      x: 10 + Math.random() * 78,
      y: 16 + Math.random() * 64,
      vx: (Math.random() > 0.5 ? 1 : -1) * (0.35 + Math.random() * 0.45),
      vy: (Math.random() > 0.5 ? 1 : -1) * (0.25 + Math.random() * 0.35),
      kind,
      skillLabel:
        SKILL_REVEALS[Math.floor(Math.random() * SKILL_REVEALS.length)],
    };
  }, []);

  const stopLoops = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  // Switch active game cleanly
  const handleSwitchGame = (nextGame: ActiveGame) => {
    stopLoops();
    setActiveGame(nextGame);
    setGameState("TITLE_MENU");
    setScore(0);
    scoreRef.current = 0;
    setStreak(0);
    setTimeLeft(30);
    setPopToasts([]);
    setCaughtCount(0);
    setFlippedStack(0);
    setFlipFeedback("Hit the golden zone to flip!");
  };

  // Start or restart game
  const startGame = () => {
    stopLoops();
    playOrderBell(soundEnabled);
    setScore(0);
    scoreRef.current = 0;
    setStreak(0);
    setTimeLeft(30);
    setPopToasts([]);
    setCaughtCount(0);
    setFlippedStack(0);
    setCurrentOrderIdx(0);
    setFlipFeedback("Tap Flip Order or press Space in the golden zone!");
    gaugeRef.current = 12;
    gaugeDirRef.current = 1;
    setGaugePos(12);

    if (activeGame === "jellyfish") {
      setJellies([
        createJelly(1),
        createJelly(2),
        createJelly(3),
        createJelly(4),
        createJelly(5),
        createJelly(6),
      ]);
    }

    setGameState("PLAYING");
  };

  // Countdown Timer during PLAYING state
  useEffect(() => {
    if (gameState !== "PLAYING") return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          stopLoops();
          setGameState("GAME_OVER");
          playSuccess(soundEnabled);
          persistHighScore(activeGame, scoreRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [gameState, activeGame, soundEnabled, persistHighScore, stopLoops]);

  // Animation loop for Jellyfish movement OR Flipper gauge sweep
  useEffect(() => {
    if (gameState !== "PLAYING") {
      stopLoops();
      return;
    }

    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(36, now - lastTime) / 16.67;
      lastTime = now;

      if (activeGame === "jellyfish") {
        setJellies((prev) =>
          prev.map((j) => {
            let nx = j.x + j.vx * dt;
            let ny = j.y + j.vy * dt;
            let vx = j.vx;
            let vy = j.vy;
            if (nx < 7 || nx > 89) {
              vx = -vx;
              nx = Math.max(7, Math.min(89, nx));
            }
            if (ny < 12 || ny > 78) {
              vy = -vy;
              ny = Math.max(12, Math.min(78, ny));
            }
            return { ...j, x: nx, y: ny, vx, vy };
          })
        );
      } else {
        const speed = 1.65 + Math.min(1.6, flippedStack * 0.08);
        let nextPos = gaugeRef.current + gaugeDirRef.current * speed * dt;
        if (nextPos >= 96) {
          nextPos = 96;
          gaugeDirRef.current = -1;
        } else if (nextPos <= 4) {
          nextPos = 4;
          gaugeDirRef.current = 1;
        }
        gaugeRef.current = nextPos;
        setGaugePos(nextPos);
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => stopLoops();
  }, [gameState, activeGame, flippedStack, stopLoops]);

  // Catch Jellyfish handler
  const handleCatchJelly = (jelly: JellyEntity) => {
    if (gameState !== "PLAYING") return;

    setNetPos({ x: jelly.x, y: jelly.y });
    window.setTimeout(() => setNetPos(null), 220);

    let delta = 10;
    let toastText = `${jelly.skillLabel} +10`;
    let tone: PopToast["tone"] = "good";

    if (jelly.kind === "golden") {
      delta = 25;
      toastText = `Golden ${jelly.skillLabel} +25`;
      tone = "golden";
      playJellyCatch(soundEnabled, true);
      setStreak((s) => s + 1);
      setCaughtCount((c) => c + 1);
    } else if (jelly.kind === "zappy") {
      delta = -15;
      toastText = "Zapped! -15";
      tone = "bad";
      playZap(soundEnabled);
      setStreak(0);
    } else {
      playJellyCatch(soundEnabled, false);
      setStreak((s) => s + 1);
      setCaughtCount((c) => c + 1);
    }

    setScore((prev) => {
      const next = Math.max(0, prev + delta);
      scoreRef.current = next;
      return next;
    });

    const toastId = Date.now() + Math.random();
    setPopToasts((prev) => [
      ...prev,
      { id: toastId, x: jelly.x, y: jelly.y, text: toastText, tone },
    ]);
    window.setTimeout(() => {
      setPopToasts((prev) => prev.filter((t) => t.id !== toastId));
    }, 700);

    // Respawn caught jellyfish
    setJellies((prev) =>
      prev.map((item) => (item.id === jelly.id ? createJelly(Math.random() * 50) : item))
    );
  };

  // Grill Flipper action
  const handleFlipOrder = useCallback(() => {
    if (gameState !== "PLAYING" || activeGame !== "flipper") return;

    const pos = gaugeRef.current;
    const distanceFromCenter = Math.abs(pos - 50);

    if (distanceFromCenter <= 10) {
      const bonus = 20 + Math.min(20, streak * 4);
      playJellyCatch(soundEnabled, true);
      setScore((prev) => {
        const next = prev + bonus;
        scoreRef.current = next;
        return next;
      });
      setStreak((s) => s + 1);
      setFlippedStack((f) => f + 1);
      setPattyJumpKey((k) => k + 1);
      setCurrentOrderIdx((idx) => (idx + 1) % FLIP_ORDERS.length);
      setFlipFeedback(`Perfect flip! +${bonus} pts`);
    } else if (distanceFromCenter <= 22) {
      playBounce(soundEnabled);
      setScore((prev) => {
        const next = prev + 10;
        scoreRef.current = next;
        return next;
      });
      setStreak((s) => s + 1);
      setFlippedStack((f) => f + 1);
      setPattyJumpKey((k) => k + 1);
      setCurrentOrderIdx((idx) => (idx + 1) % FLIP_ORDERS.length);
      setFlipFeedback("Nice flip! +10 pts");
    } else {
      playZap(soundEnabled);
      setStreak(0);
      setFlipFeedback("Too early or late! Aim for the golden center.");
    }
  }, [gameState, activeGame, streak, soundEnabled]);

  // Spacebar shortcut for Grill Flipper when active
  useEffect(() => {
    if (gameState !== "PLAYING" || activeGame !== "flipper") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        handleFlipOrder();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [gameState, activeGame, handleFlipOrder]);

  return (
    <section id="arcade" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Game Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="space-y-2">
            <p className="text-sm font-bold text-reef-coral dark:text-reef-coral-glow">
              Playable Reef Break · Bikini Bottom Arcade
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground [text-wrap:balance]">
              Take a 30-Second Underwater Break
            </h2>
          </div>

          <div
            className="grid grid-cols-2 sm:inline-flex w-full sm:w-auto items-center rounded-xl bg-secondary p-1"
            role="tablist"
            aria-label="Choose a mini-game"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGame === "jellyfish"}
              onClick={() => handleSwitchGame("jellyfish")}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg px-3 sm:px-4 py-2.5 sm:py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                activeGame === "jellyfish"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Sparkles className="h-4 w-4 text-reef-coral dark:text-reef-coral-glow shrink-0" />
              <span>Jellyfish Catcher</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeGame === "flipper"}
              onClick={() => handleSwitchGame("flipper")}
              className={`inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg px-3 sm:px-4 py-2.5 sm:py-2 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${
                activeGame === "flipper"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Utensils className="h-4 w-4 text-amber-500 dark:text-reef-yellow-glow shrink-0" />
              <span>Grill Flipper</span>
            </button>
          </div>
        </div>

        {/* Arcade Cabinet Card */}
        <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          {/* Unobtrusive Top HUD Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-secondary/45 px-5 py-3.5 text-xs sm:text-sm">
            <div className="flex flex-wrap items-center gap-5 font-mono font-bold tabular-nums text-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="h-4 w-4 text-amber-500" />
                Score: {score}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Flame className="h-4 w-4 text-reef-coral" />
                Streak: {streak}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Timer className="h-4 w-4 text-reef-teal dark:text-reef-cyan" />
                Time: {timeLeft}s
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold tabular-nums text-muted-foreground">
                Best: {highScores[activeGame]}
              </span>
              {gameState === "PLAYING" && (
                <button
                  type="button"
                  onClick={startGame}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-bold text-foreground hover:bg-secondary transition-colors whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Restart</span>
                </button>
              )}
            </div>
          </div>

          {/* Dedicated Play Arena */}
          <div className="relative h-[340px] sm:h-[370px] w-full overflow-hidden bg-gradient-to-b from-[#0b4b6b] via-[#0c3c5a] to-[#082438] select-none">
            {/* TITLE MENU STATE */}
            {gameState === "TITLE_MENU" && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center text-white">
                <div className="max-w-md space-y-4">
                  <p className="font-mono text-xs font-bold text-reef-yellow-glow">
                    {activeGame === "jellyfish"
                      ? "30-Second Reef Challenge"
                      : "30-Second Galley Shift"}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                    {activeGame === "jellyfish"
                      ? "Jellyfish Fields Catcher"
                      : "Krusty Grill Order Flipper"}
                  </h3>
                  <p className="text-sm leading-relaxed text-sky-100/90">
                    {activeGame === "jellyfish"
                      ? "Tap drifting pink (+10) and golden (+25) jellyfish to uncover Mahran's skills and apps. Watch out for zappy purple stingers (-15)!"
                      : "Press Flip Order or hit Spacebar when the spatula hits the golden sizzle zone to flip Perum Bulog & Krusty orders on a hot streak!"}
                  </p>
                  <button
                    type="button"
                    onClick={startGame}
                    className="inline-flex items-center gap-2 rounded-xl bg-reef-yellow px-6 py-3 text-sm font-extrabold text-reef-ink shadow-md transition-transform hover:-translate-y-0.5 hover:bg-amber-300 active:translate-y-0"
                  >
                    <Play className="h-4 w-4" />
                    <span>Start Game</span>
                  </button>
                </div>
              </div>
            )}

            {/* ACTIVE PLAY: JELLYFISH CATCHER */}
            {gameState === "PLAYING" && activeGame === "jellyfish" && (
              <div className="relative h-full w-full">
                {jellies.map((jelly) => (
                  <motion.button
                    key={jelly.id}
                    type="button"
                    onClick={() => handleCatchJelly(jelly)}
                    aria-label={`Catch ${jelly.kind} jellyfish`}
                    style={{
                      left: `${jelly.x}%`,
                      top: `${jelly.y}%`,
                    }}
                    whileHover={{ scale: 1.16 }}
                    whileTap={{ scale: 0.78 }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center cursor-pointer focus:outline-none p-2.5 min-w-[56px] min-h-[56px] touch-manipulation"
                  >
                    {/* Stylized Jellyfish Bell */}
                    <span
                      className={`flex h-12 w-14 items-center justify-center rounded-t-full rounded-b-xl border-2 shadow-lg ${
                        jelly.kind === "golden"
                          ? "border-amber-200 bg-gradient-to-b from-amber-300 to-amber-500 text-amber-950"
                          : jelly.kind === "zappy"
                          ? "border-violet-300 bg-gradient-to-b from-violet-500 to-purple-800 text-white"
                          : "border-rose-200 bg-gradient-to-b from-pink-400 to-rose-500 text-white"
                      }`}
                    >
                      {jelly.kind === "zappy" ? (
                        <Zap className="h-4 w-4" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                    </span>
                    {/* Tentacles */}
                    <span className="flex gap-1.5 -mt-0.5">
                      <span
                        className={`h-3.5 w-1 rounded-full ${
                          jelly.kind === "golden"
                            ? "bg-amber-300"
                            : jelly.kind === "zappy"
                            ? "bg-violet-400"
                            : "bg-pink-300"
                        }`}
                      />
                      <span
                        className={`h-4 w-1 rounded-full ${
                          jelly.kind === "golden"
                            ? "bg-amber-200"
                            : jelly.kind === "zappy"
                            ? "bg-violet-300"
                            : "bg-rose-300"
                        }`}
                      />
                      <span
                        className={`h-3.5 w-1 rounded-full ${
                          jelly.kind === "golden"
                            ? "bg-amber-300"
                            : jelly.kind === "zappy"
                            ? "bg-violet-400"
                            : "bg-pink-300"
                        }`}
                      />
                    </span>
                  </motion.button>
                ))}

                {/* Swinging Net Flash */}
                <AnimatePresence>
                  {netPos && (
                    <motion.div
                      initial={{ scale: 0.5, rotate: -25, opacity: 1 }}
                      animate={{ scale: 1.35, rotate: 18, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{ left: `${netPos.x}%`, top: `${netPos.y}%` }}
                      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 h-16 w-16 rounded-full border-4 border-reef-yellow-glow"
                    />
                  )}
                </AnimatePresence>

                {/* Floating Skill + Score Pop Toasts */}
                <AnimatePresence>
                  {popToasts.map((toast) => (
                    <motion.div
                      key={toast.id}
                      initial={{ opacity: 1, y: 0, scale: 0.9 }}
                      animate={{ opacity: 0, y: -38, scale: 1.05 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.65 }}
                      style={{ left: `${toast.x}%`, top: `${toast.y}%` }}
                      className={`pointer-events-none absolute -translate-x-1/2 font-display text-xs sm:text-sm font-extrabold whitespace-nowrap drop-shadow ${
                        toast.tone === "golden"
                          ? "text-reef-yellow-glow"
                          : toast.tone === "bad"
                          ? "text-rose-300"
                          : "text-cyan-200"
                      }`}
                    >
                      {toast.text}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* ACTIVE PLAY: GRILL ORDER FLIPPER */}
            {gameState === "PLAYING" && activeGame === "flipper" && (
              <div className="relative h-full w-full flex flex-col items-center justify-between p-6 text-white">
                <div className="text-center">
                  <p className="font-mono text-xs text-sky-200">
                    Orders Served: {flippedStack}
                  </p>
                  <h4 className="font-display text-xl sm:text-2xl font-extrabold text-reef-yellow-glow mt-1">
                    Now Grilling: {FLIP_ORDERS[currentOrderIdx]}
                  </h4>
                  <p className="text-xs sm:text-sm text-sky-100/90 mt-1">
                    {flipFeedback}
                  </p>
                </div>

                {/* Animated Flipping Order Disc */}
                <div className="relative flex items-center justify-center h-24">
                  <motion.div
                    key={pattyJumpKey}
                    initial={{ y: 0, rotate: 0, scale: 1 }}
                    animate={
                      pattyJumpKey > 0
                        ? { y: [0, -54, 0], rotate: [0, 180, 360], scale: [1, 1.15, 1] }
                        : { y: 0 }
                    }
                    transition={{ duration: 0.42, ease: "easeOut" }}
                    className="flex h-16 w-48 items-center justify-center rounded-2xl border-2 border-amber-200 bg-gradient-to-b from-amber-400 to-amber-600 text-reef-ink font-display font-extrabold text-sm shadow-lg"
                  >
                    {FLIP_ORDERS[currentOrderIdx]}
                  </motion.div>
                </div>

                {/* Sizzle Timing Gauge + Flip Button */}
                <div className="w-full max-w-md space-y-4">
                  <div className="relative h-7 w-full rounded-full border border-white/25 bg-slate-900/90 overflow-hidden">
                    {/* Good Zone */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 left-[28%] w-[44%] bg-emerald-500/35"
                    />
                    {/* Golden Perfect Center */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 left-[40%] w-[20%] bg-reef-yellow/75"
                    />
                    {/* Moving Spatula Pointer */}
                    <div
                      style={{ left: `${gaugePos}%` }}
                      className="absolute top-0.5 bottom-0.5 w-3 -translate-x-1/2 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.95)]"
                    />
                  </div>

                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={handleFlipOrder}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-reef-yellow px-8 py-3.5 sm:py-3 text-sm font-extrabold text-reef-ink shadow-md transition-transform hover:bg-amber-300 active:scale-95 touch-manipulation"
                    >
                      <Utensils className="h-4 w-4" />
                      <span>Flip Order (Space)</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* GAME OVER STATE */}
            {gameState === "GAME_OVER" && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/75 p-6 text-center text-white backdrop-blur-sm">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="max-w-sm space-y-4 rounded-2xl border border-white/20 bg-slate-900/95 p-6 shadow-xl"
                >
                  <p className="font-mono text-xs font-bold text-reef-yellow-glow">
                    Shift Complete!
                  </p>
                  <h3 className="font-display text-3xl font-extrabold tabular-nums">
                    {score} Points
                  </h3>
                  <p className="text-sm text-sky-100/90">
                    {activeGame === "jellyfish"
                      ? `You caught ${caughtCount} jellyfish across Bikini Bottom! High score: ${highScores.jellyfish}.`
                      : `You flipped ${flippedStack} orders cleanly! High score: ${highScores.flipper}.`}
                  </p>
                  <div className="flex items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={startGame}
                      className="inline-flex items-center gap-2 rounded-xl bg-reef-yellow px-5 py-2.5 text-sm font-extrabold text-reef-ink hover:bg-amber-300 transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Play Again</span>
                    </button>
                  </div>
                </motion.div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
