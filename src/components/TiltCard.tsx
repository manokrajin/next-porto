"use client";

import React, { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number; // Maximum angle of tilt in degrees
  perspective?: number; // Perspective value in pixels
  scale?: number; // Hover scale multiplier
  className?: string;
}

export default function TiltCard({
  children,
  maxTilt = 8,
  perspective = 1000,
  scale = 1.02,
  className,
  ...props
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [deviceTilt, setDeviceTilt] = useState({ rotateX: 0, rotateY: 0 });

  // Gyroscope orientation handler for mobile browsers
  useEffect(() => {
    if (typeof window === "undefined") return;

    let throttleTimer: number | null = null;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (throttleTimer) return;

      // Throttle event handler to run ~20fps for performance
      throttleTimer = window.setTimeout(() => {
        throttleTimer = null;
      }, 50);

      // beta (front-back tilt, range [-180, 180])
      // gamma (left-right tilt, range [-90, 90])
      if (e.beta === null || e.gamma === null) return;

      // Assume normal mobile device holding angle is ~50 degrees beta and 0 degrees gamma
      const restingBeta = 50;
      const restingGamma = 0;

      const betaDev = e.beta - restingBeta;
      const gammaDev = e.gamma - restingGamma;

      // Clamp deviations to max 25 degrees to prevent extreme spins
      const maxDev = 25;
      const clampBeta = Math.max(-maxDev, Math.min(maxDev, betaDev));
      const clampGamma = Math.max(-maxDev, Math.min(maxDev, gammaDev));

      // Calculate rotations scaled to maxTilt
      const rX = -(clampBeta / maxDev) * maxTilt;
      const rY = (clampGamma / maxDev) * maxTilt;

      setDeviceTilt({ rotateX: rX, rotateY: rY });
    };

    // Only attach device orientation listener if it is a touch device
    const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      window.addEventListener("deviceorientation", handleOrientation, { passive: true });
    }

    return () => {
      window.removeEventListener("deviceorientation", handleOrientation);
      if (throttleTimer) window.clearTimeout(throttleTimer);
    };
  }, [maxTilt]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCoords({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setIsHovered(true);
    handleTouchUpdate(e);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    handleTouchUpdate(e);
  };

  const handleTouchEnd = () => {
    setIsHovered(false);
  };

  const handleTouchUpdate = (e: TouchEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    setCoords({ x, y });
  };

  // Calculate rotation angles based on priority:
  // Active Hover/Touch coordinates first, fallback to Mobile Gyroscope device tilt, fallback to neutral
  let rotateX = 0;
  let rotateY = 0;
  let glowStyle: React.CSSProperties = { opacity: 0 };

  if (isHovered && cardRef.current) {
    const card = cardRef.current;
    const width = card.clientWidth;
    const height = card.clientHeight;

    const xPct = coords.x / width - 0.5;
    const yPct = coords.y / height - 0.5;

    rotateX = -yPct * maxTilt;
    rotateY = xPct * maxTilt;

    glowStyle = {
      opacity: 1,
      background: `radial-gradient(circle 180px at ${coords.x}px ${coords.y}px, rgba(255, 255, 255, 0.12), transparent 75%)`,
      transition: "opacity 0.2s ease",
    };
  } else {
    // If not touched, follow device orientation tilt (which is 0 on desktop)
    rotateX = deviceTilt.rotateX;
    rotateY = deviceTilt.rotateY;
  }

  // Active hover/touch scales up slightly, gyroscope tilt stays standard scale
  const activeScale = isHovered ? scale : 1;

  const transformStyle = `perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${activeScale})`;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{
        transform: transformStyle,
        transformStyle: "preserve-3d",
        transition: isHovered
          ? "transform 0.1s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.1s ease"
          : "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease",
        willChange: "transform",
      }}
      className={cn(
        "relative overflow-hidden rounded-xl transition-shadow duration-300",
        isHovered ? "shadow-2xl shadow-blue-500/10" : "shadow-md",
        className
      )}
      {...props}
    >
      {/* Glow sheen overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-30 mix-blend-overlay"
        style={glowStyle}
      />
      {/* Render children inside wrapper that preserves 3D */}
      <div className="h-full w-full" style={{ transform: "translateZ(10px)", transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </div>
  );
}
