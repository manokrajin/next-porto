"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { playBubblePop } from "@/lib/sound";

interface BubbleItem {
  id: number;
  leftPct: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
}

const INITIAL_BUBBLES: BubbleItem[] = [
  { id: 1, leftPct: 6, size: 32, duration: 15, delay: 0, drift: 16 },
  { id: 2, leftPct: 14, size: 22, duration: 12, delay: 2.2, drift: -14 },
  { id: 3, leftPct: 24, size: 38, duration: 17, delay: 4.5, drift: 18 },
  { id: 4, leftPct: 37, size: 24, duration: 13, delay: 1.1, drift: -12 },
  { id: 5, leftPct: 52, size: 30, duration: 16, delay: 3.4, drift: 14 },
  { id: 6, leftPct: 68, size: 36, duration: 14, delay: 0.7, drift: -16 },
  { id: 7, leftPct: 81, size: 26, duration: 12.5, delay: 2.8, drift: 15 },
  { id: 8, leftPct: 92, size: 34, duration: 16.5, delay: 1.8, drift: -18 },
];

interface ReefAtmosphereProps {
  isNight: boolean;
  soundEnabled: boolean;
  onBubblePop: () => void;
}

export default function ReefAtmosphere({
  isNight,
  soundEnabled,
  onBubblePop,
}: ReefAtmosphereProps) {
  const [bubbles, setBubbles] = useState<BubbleItem[]>(INITIAL_BUBBLES);
  const [poppedRipples, setPoppedRipples] = useState<
    { id: number; x: number; y: number }[]
  >([]);

  const handlePop = useCallback(
    (bubble: BubbleItem, e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      playBubblePop(soundEnabled);
      onBubblePop();

      const rect = e.currentTarget.getBoundingClientRect();
      const rippleId = Date.now() + Math.random();
      setPoppedRipples((prev) => [
        ...prev,
        { id: rippleId, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      ]);

      setTimeout(() => {
        setPoppedRipples((prev) => prev.filter((r) => r.id !== rippleId));
      }, 420);

      setBubbles((prev) =>
        prev.map((item) =>
          item.id === bubble.id
            ? {
                ...item,
                id: Date.now() + Math.floor(Math.random() * 10000),
                leftPct: Math.max(5, Math.min(94, Math.round(Math.random() * 90) + 4)),
                size: 22 + Math.floor(Math.random() * 18),
                delay: 0.2,
              }
            : item
        )
      );
    },
    [soundEnabled, onBubblePop]
  );

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Underwater Sunbeams (Day) or Bioluminescent Glow (Night) */}
      <div
        className={`absolute -top-24 left-[8%] w-40 h-[75vh] animate-reef-rays transition-opacity duration-700 ${
          isNight
            ? "bg-gradient-to-b from-sky-400/10 via-cyan-300/5 to-transparent"
            : "bg-gradient-to-b from-white/50 via-cyan-100/20 to-transparent"
        }`}
      />
      <div
        className={`absolute -top-24 left-[44%] w-52 h-[80vh] animate-reef-rays transition-opacity duration-700 ${
          isNight
            ? "bg-gradient-to-b from-amber-300/8 via-sky-400/5 to-transparent"
            : "bg-gradient-to-b from-white/45 via-amber-100/20 to-transparent"
        }`}
        style={{ animationDelay: "2.4s" }}
      />
      <div
        className={`absolute -top-24 right-[10%] w-36 h-[70vh] animate-reef-rays transition-opacity duration-700 ${
          isNight
            ? "bg-gradient-to-b from-rose-400/10 via-cyan-400/5 to-transparent"
            : "bg-gradient-to-b from-white/45 via-sky-100/20 to-transparent"
        }`}
        style={{ animationDelay: "4.6s" }}
      />

      {/* Interactive Click-to-Pop Rising Reef Bubbles */}
      {bubbles.map((bubble) => (
        <motion.button
          key={bubble.id}
          type="button"
          tabIndex={-1}
          aria-label="Pop reef bubble"
          onClick={(e) => handlePop(bubble, e)}
          initial={{ y: "106vh", x: 0, opacity: 0 }}
          animate={{
            y: "-12vh",
            x: [0, bubble.drift, -bubble.drift * 0.6, 0],
            opacity: [0, 0.78, 0.78, 0],
          }}
          transition={{
            y: {
              duration: bubble.duration,
              repeat: Infinity,
              delay: bubble.delay,
              ease: "linear",
            },
            x: {
              duration: bubble.duration * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
            },
            opacity: {
              duration: bubble.duration,
              repeat: Infinity,
              delay: bubble.delay,
              times: [0, 0.1, 0.88, 1],
            },
          }}
          whileHover={{ scale: 1.25 }}
          whileTap={{ scale: 0.7 }}
          style={{
            left: `${bubble.leftPct}%`,
            width: bubble.size,
            height: bubble.size,
          }}
          className={`pointer-events-auto absolute top-0 rounded-full cursor-pointer transition-colors focus:outline-none ${
            isNight
              ? "border border-sky-300/45 bg-sky-300/10 shadow-[inset_0_0_10px_rgba(125,211,252,0.35)]"
              : "border border-white/80 bg-white/35 shadow-[inset_0_2px_8px_rgba(255,255,255,0.85)]"
          }`}
        >
          <span className="block w-[28%] h-[28%] rounded-full bg-white/80 translate-x-[55%] -translate-y-[45%]" />
        </motion.button>
      ))}

      {/* Popped Bubble Burst Ripples */}
      <AnimatePresence>
        {poppedRipples.map((ripple) => (
          <motion.div
            key={ripple.id}
            initial={{ scale: 0.4, opacity: 0.9 }}
            animate={{ scale: 2.2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.36, ease: "easeOut" }}
            style={{ left: ripple.x - 18, top: ripple.y - 18 }}
            className={`fixed w-9 h-9 rounded-full border-2 pointer-events-none ${
              isNight ? "border-reef-yellow-glow" : "border-reef-teal"
            }`}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
