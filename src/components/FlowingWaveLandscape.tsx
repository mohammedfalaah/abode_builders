"use client";

import React from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

// Generate smooth 3D parametric contour wave paths rising from left & right edges toward bottom center
const LEFT_CONTOUR_COUNT = 20;
const RIGHT_CONTOUR_COUNT = 20;

export default function FlowingWaveLandscape() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, 55]);

  // Precompute parametric contour paths for left sweeping ridge
  const leftContours = Array.from({ length: LEFT_CONTOUR_COUNT }, (_, i) => {
    const t = i / (LEFT_CONTOUR_COUNT - 1);
    const startY = 175 + t * 380;
    const cp1X = 240 + t * 70;
    const cp1Y = 230 + t * 320;
    const cp2X = 510 + t * 40;
    const cp2Y = 470 + t * 145;
    const endX = 860 - t * 90;
    const endY = 670 + t * 60;
    const opacity = 0.08 + (1 - Math.abs(t - 0.45)) * 0.24;

    return {
      d: `M -40 ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`,
      opacity,
    };
  });

  // Precompute parametric contour paths for right sweeping ridge
  const rightContours = Array.from({ length: RIGHT_CONTOUR_COUNT }, (_, i) => {
    const t = i / (RIGHT_CONTOUR_COUNT - 1);
    const startY = 175 + t * 380;
    const cp1X = 1200 - t * 70;
    const cp1Y = 230 + t * 320;
    const cp2X = 930 - t * 40;
    const cp2Y = 470 + t * 145;
    const endX = 580 + t * 90;
    const endY = 670 + t * 60;
    const opacity = 0.08 + (1 - Math.abs(t - 0.45)) * 0.24;

    return {
      d: `M 1480 ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`,
      opacity,
    };
  });

  return (
    <motion.div
      style={prefersReducedMotion ? undefined : { y: parallaxY }}
      className="absolute inset-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Ambient Top & Center Warm Light Sources */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-radial from-[#FFFFFF] via-[#F7F5EF]/70 to-transparent blur-3xl opacity-90" />
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                opacity: [0.35, 0.6, 0.35],
                scale: [1, 1.05, 1],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[620px] h-[300px] rounded-full bg-radial from-[#D8C4A5]/45 via-[#E8DDCB]/25 to-transparent blur-3xl"
      />

      {/* Full-Width 3D Sculptural Wave Topography SVG */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 left-0 w-full h-[85%] sm:h-[92%]"
      >
        <defs>
          {/* Sculptural Surface Fills */}
          <linearGradient id="waveSurfaceLeft" x1="0" y1="180" x2="720" y2="700" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#E8DDCB" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#D8C4A5" stopOpacity="0.22" />
          </linearGradient>

          <linearGradient id="waveSurfaceRight" x1="1440" y1="180" x2="720" y2="700" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#E8DDCB" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#D8C4A5" stopOpacity="0.22" />
          </linearGradient>

          <linearGradient id="waveDeepLeft" x1="0" y1="300" x2="760" y2="720" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E8DDCB" stopOpacity="0.7" />
            <stop offset="65%" stopColor="#D8C4A5" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#F7F5EF" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="waveDeepRight" x1="1440" y1="300" x2="680" y2="720" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E8DDCB" stopOpacity="0.7" />
            <stop offset="65%" stopColor="#D8C4A5" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#F7F5EF" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="contourStrokeLeft" x1="0" y1="250" x2="820" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A38A70" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#D8C4A5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#E8DDCB" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="contourStrokeRight" x1="1440" y1="250" x2="620" y2="680" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A38A70" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#D8C4A5" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#E8DDCB" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Back Sculptural Terraces (Left & Right) */}
        <path
          d="M -40 160 C 260 210, 500 450, 860 680 L -40 720 Z"
          fill="url(#waveSurfaceLeft)"
        />
        <path
          d="M 1480 160 C 1180 210, 940 450, 580 680 L 1480 720 Z"
          fill="url(#waveSurfaceRight)"
        />

        {/* Foreground Sculptural Wave Planes */}
        <motion.path
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  d: [
                    "M -40 280 C 280 330, 510 520, 840 715 L -40 720 Z",
                    "M -40 270 C 295 318, 520 510, 850 715 L -40 720 Z",
                    "M -40 280 C 280 330, 510 520, 840 715 L -40 720 Z",
                  ],
                }
          }
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          d="M -40 280 C 280 330, 510 520, 840 715 L -40 720 Z"
          fill="url(#waveDeepLeft)"
        />

        <motion.path
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  d: [
                    "M 1480 280 C 1160 330, 930 520, 600 715 L 1480 720 Z",
                    "M 1480 270 C 1145 318, 920 510, 590 715 L 1480 720 Z",
                    "M 1480 280 C 1160 330, 930 520, 600 715 L 1480 720 Z",
                  ],
                }
          }
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          d="M 1480 280 C 1160 330, 930 520, 600 715 L 1480 720 Z"
          fill="url(#waveDeepRight)"
        />

        {/* Fine Parametric Parallel Architectural Contour Lines — Left Bank */}
        <g fill="none">
          {leftContours.map((line, idx) => (
            <path
              key={`l-${idx}`}
              d={line.d}
              stroke="url(#contourStrokeLeft)"
              strokeWidth={idx % 5 === 0 ? "1.3" : "0.75"}
              strokeOpacity={line.opacity}
            />
          ))}
        </g>

        {/* Fine Parametric Parallel Architectural Contour Lines — Right Bank */}
        <g fill="none">
          {rightContours.map((line, idx) => (
            <path
              key={`r-${idx}`}
              d={line.d}
              stroke="url(#contourStrokeRight)"
              strokeWidth={idx % 5 === 0 ? "1.3" : "0.75"}
              strokeOpacity={line.opacity}
            />
          ))}
        </g>

        {/* Subtle Glowing Horizon Crest Highlight */}
        <path
          d="M -40 160 C 260 210, 500 450, 860 680"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M 1480 160 C 1180 210, 940 450, 580 680"
          stroke="#FFFFFF"
          strokeOpacity="0.85"
          strokeWidth="1.5"
          fill="none"
        />
      </svg>

      {/* Subtle Decorative Light Particles */}
      <div className="hidden sm:block absolute top-[32%] left-[14%] w-1.5 h-1.5 rounded-full bg-[#A38A70]/35" />
      <div className="hidden sm:block absolute top-[26%] right-[16%] w-1.5 h-1.5 rounded-full bg-[#A38A70]/35" />
      <div className="hidden md:block absolute top-[48%] left-[22%] w-1 h-1 rounded-full bg-[#D8C4A5]/70" />
      <div className="hidden md:block absolute top-[45%] right-[21%] w-1 h-1 rounded-full bg-[#D8C4A5]/70" />
    </motion.div>
  );
}
