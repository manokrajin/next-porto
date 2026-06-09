"use client";

import { useEffect, useState } from "react";

interface ParallaxBackgroundProps {
  isDarkMode: boolean;
}

export default function ParallaxBackground({ isDarkMode }: ParallaxBackgroundProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Trigger scroll position check once on mount
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Blob 1 - Top Left: Blue. Moves slower (15% offset) */}
      <div
        className={`absolute top-[10%] left-[5%] w-[30rem] h-[30rem] rounded-full opacity-20 blur-[100px] transition-colors duration-500 ${
          isDarkMode ? "bg-blue-600" : "bg-blue-400"
        }`}
        style={{
          transform: `translate3d(0, ${scrollY * 0.15}px, 0)`,
          willChange: "transform",
        }}
      />

      {/* Blob 2 - Middle Right: Purple. Moves faster (30% offset) */}
      <div
        className={`absolute top-[45%] right-[5%] w-[25rem] h-[25rem] rounded-full opacity-20 blur-[100px] transition-colors duration-500 ${
          isDarkMode ? "bg-purple-600" : "bg-purple-400"
        }`}
        style={{
          transform: `translate3d(0, ${scrollY * 0.3}px, 0)`,
          willChange: "transform",
        }}
      />

      {/* Blob 3 - Bottom Left: Pink. Moves medium (22% offset) */}
      <div
        className={`absolute top-[75%] left-[8%] w-[28rem] h-[28rem] rounded-full opacity-15 blur-[100px] transition-colors duration-500 ${
          isDarkMode ? "bg-pink-500" : "bg-pink-300"
        }`}
        style={{
          transform: `translate3d(0, ${scrollY * 0.22}px, 0)`,
          willChange: "transform",
        }}
      />

      {/* Blob 4 - Dynamic ambient glow near the top-center */}
      <div
        className={`absolute top-[-5%] left-[45%] w-[20rem] h-[20rem] rounded-full opacity-10 blur-[80px] transition-colors duration-500 ${
          isDarkMode ? "bg-indigo-500" : "bg-indigo-300"
        }`}
        style={{
          transform: `translate3d(0, ${scrollY * 0.1}px, 0)`,
          willChange: "transform",
        }}
      />
    </div>
  );
}
