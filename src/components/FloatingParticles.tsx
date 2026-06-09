"use client";

import { useEffect, useState, useMemo } from "react";

interface Particle {
  id: number;
  x: number; // horizontal percentage (0 to 100)
  y: number; // vertical percentage (0 to 100)
  size: number; // size in pixels
  speedScroll: number; // scroll parallax speed multiplier
  speedMouse: number; // mouse parallax speed multiplier
  opacity: number;
  colorClass: string;
}

export default function FloatingParticles() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });

  // Generate particles only once on mount
  const particles: Particle[] = useMemo(() => {
    const list: Particle[] = [];
    const colors = [
      "bg-blue-400/30 dark:bg-blue-500/20",
      "bg-purple-400/30 dark:bg-purple-500/20",
      "bg-pink-400/30 dark:bg-pink-500/20",
      "bg-indigo-400/30 dark:bg-indigo-500/20",
    ];

    for (let i = 0; i < 25; i++) {
      list.push({
        id: i,
        // Distribute nicely across the page height (0 to 100%)
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 8 + 4, // 4px to 12px
        speedScroll: Math.random() * 0.4 + 0.1, // 0.1 to 0.5
        speedMouse: Math.random() * 15 + 5, // 5 to 20 px max translation
        opacity: Math.random() * 0.4 + 0.2, // 0.2 to 0.6 opacity
        colorClass: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    return list;
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });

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

    const handleMouseMove = (e: MouseEvent) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setMousePos({ x: e.clientX, y: e.clientY });
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Compute normalized mouse position from -0.5 to 0.5
  const normX = mousePos.x / (windowSize.width || 1) - 0.5;
  const normY = mousePos.y / (windowSize.height || 1) - 0.5;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => {
        // Translate particles based on scroll (downwards) and mouse movement (offset)
        const transX = normX * p.speedMouse;
        const transY = scrollY * p.speedScroll + normY * p.speedMouse;

        return (
          <div
            key={p.id}
            className={`absolute rounded-full pointer-events-none transition-all duration-300 ease-out backdrop-blur-[1px] ${p.colorClass}`}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              transform: `translate3d(${transX}px, ${transY}px, 0)`,
              willChange: "transform",
            }}
          />
        );
      })}
    </div>
  );
}
