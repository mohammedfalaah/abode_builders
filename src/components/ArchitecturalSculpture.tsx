"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function ArchitecturalSculpture() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative flex flex-col items-center justify-center select-none pointer-events-none my-4 sm:my-6">
      {/* Soft Ambient Champagne Halo */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.55, 0.85, 0.55],
              }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-52 h-52 sm:w-72 sm:h-72 rounded-full bg-radial from-[#D8C4A5]/45 via-[#E8DDCB]/25 to-transparent blur-2xl"
      />

      {/* Orbital Thin Architectural Ring */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-[#A38A70]/20 border-dashed"
      />

      {/* Floating 3D Architectural Pavilion / House Emblem */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.94 }}
        animate={
          prefersReducedMotion
            ? { opacity: 1, y: 0, scale: 1 }
            : {
                opacity: 1,
                y: [-7, 7, -7],
                scale: 1,
              }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.8 }
            : {
                opacity: { duration: 0.9, delay: 0.35 },
                scale: { duration: 0.9, delay: 0.35 },
                y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
              }
        }
        className="relative z-10 w-36 h-36 sm:w-44 sm:h-44 drop-shadow-[0_24px_32px_rgba(163,138,112,0.28)]"
      >
        <svg
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-hidden="true"
        >
          <defs>
            {/* Champagne & Ivory 3D Facet Gradients */}
            <linearGradient id="sculptRoofLeft" x1="30" y1="40" x2="115" y2="115" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#E8DDCB" />
              <stop offset="100%" stopColor="#D8C4A5" />
            </linearGradient>

            <linearGradient id="sculptRoofRight" x1="110" y1="35" x2="190" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E8DDCB" />
              <stop offset="50%" stopColor="#D8C4A5" />
              <stop offset="100%" stopColor="#A38A70" />
            </linearGradient>

            <linearGradient id="sculptWallFront" x1="55" y1="100" x2="115" y2="180" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F7F5EF" />
            </linearGradient>

            <linearGradient id="sculptWallSide" x1="110" y1="95" x2="175" y2="175" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E8DDCB" />
              <stop offset="100%" stopColor="#C8B192" />
            </linearGradient>

            <linearGradient id="sculptPortal" x1="95" y1="118" x2="125" y2="172" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A38A70" />
              <stop offset="100%" stopColor="#6D5A47" />
            </linearGradient>

            <linearGradient id="sculptPlinth" x1="35" y1="172" x2="185" y2="195" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#E8DDCB" />
              <stop offset="100%" stopColor="#D8C4A5" />
            </linearGradient>
          </defs>

          {/* Floating Architectural Base Plinth */}
          <path
            d="M42 168 L110 192 L178 168 L110 148 Z"
            fill="url(#sculptPlinth)"
            stroke="#A38A70"
            strokeOpacity="0.35"
            strokeWidth="1"
          />

          {/* Left Sunlit Facade */}
          <path
            d="M58 104 L110 124 L110 180 L58 158 Z"
            fill="url(#sculptWallFront)"
            stroke="#D8C4A5"
            strokeWidth="1"
          />

          {/* Right Shaded Facade */}
          <path
            d="M110 124 L162 104 L162 158 L110 180 Z"
            fill="url(#sculptWallSide)"
            stroke="#A38A70"
            strokeOpacity="0.4"
            strokeWidth="1"
          />

          {/* Inner Courtyard Portal Void */}
          <path
            d="M78 130 L96 137 L96 174 L78 166 Z"
            fill="url(#sculptPortal)"
          />
          <path
            d="M124 137 L142 130 L142 166 L124 174 Z"
            fill="#8A7158"
            fillOpacity="0.55"
          />

          {/* Cantilevered Upper Roof Plane - Left */}
          <path
            d="M40 102 L110 40 L110 74 L52 114 Z"
            fill="url(#sculptRoofLeft)"
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />

          {/* Cantilevered Upper Roof Plane - Right */}
          <path
            d="M110 40 L180 102 L168 114 L110 74 Z"
            fill="url(#sculptRoofRight)"
            stroke="#A38A70"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Inner Architectural Ridge & Crown Highlight */}
          <path
            d="M110 40 L110 124"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="1.2"
          />
          <path
            d="M66 96 L110 58 L154 96"
            stroke="#A38A70"
            strokeOpacity="0.45"
            strokeWidth="1"
            fill="none"
          />

          {/* Subtle Floating Architectural Framing Lines */}
          <circle cx="110" cy="40" r="2.5" fill="#FFFFFF" />
          <circle cx="40" cy="102" r="1.8" fill="#A38A70" fillOpacity="0.6" />
          <circle cx="180" cy="102" r="1.8" fill="#A38A70" fillOpacity="0.6" />
        </svg>
      </motion.div>

      {/* Dynamic Cast Shadow Below Sculpture */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scaleX: [1.05, 0.85, 1.05],
                opacity: [0.35, 0.2, 0.35],
              }
        }
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-28 sm:w-36 h-3.5 rounded-full bg-[#A38A70]/35 blur-md -mt-2"
      />
    </div>
  );
}
