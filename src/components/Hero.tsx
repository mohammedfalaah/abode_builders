"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import ArchitecturalSculpture from "./ArchitecturalSculpture";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? { initial: { opacity: 1, y: 0 }, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative w-full bg-[#E8DDCB]/45 p-2 sm:p-3 lg:p-4 text-[#292925]"
    >
      {/* Large Rounded Main Website Hero Container */}
      <div className="relative min-h-[calc(100vh-1rem)] sm:min-h-[calc(100vh-1.5rem)] lg:min-h-[calc(100vh-2rem)] w-full rounded-[24px] sm:rounded-[34px] bg-[#F7F5EF] border border-[#D8C4A5]/60 shadow-[0_24px_70px_-15px_rgba(41,41,37,0.08)] overflow-hidden flex flex-col justify-between">
        {/* Existing Architectural Background Image with Subtle Scale & Bright Ivory Overlay */}
        <div className="absolute inset-0 z-0">
          <motion.div
            initial={prefersReducedMotion ? undefined : { scale: 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease: "easeOut" }}
            className="relative w-full h-full"
          >
            <Image
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400&auto=format&fit=crop"
              alt="Abode Builders - Modern Tropical Luxury Residence"
              fill
              priority
              className="object-cover object-center"
            />
          </motion.div>

          {/* Soft Warm Ivory Gradient Overlays for Bright Luxury Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#F7F5EF]/80 via-[#F7F5EF]/68 to-[#F7F5EF]/90" />
          <div className="absolute inset-0 bg-radial from-[#F7F5EF]/50 via-transparent to-[#F7F5EF]/40" />
        </div>

        {/* Top Navigation Zone Spacer + Thin Horizontal Navigation Divider */}
        <div className="relative z-10 w-full pt-20 sm:pt-24">
          <div className="max-w-6xl mx-auto px-6 sm:px-10">
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D8C4A5]/70 to-transparent" />
          </div>
        </div>

        {/* Centered Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 pt-10 sm:pt-12 pb-6 flex-1 flex flex-col items-center justify-center text-center">
          {/* Eyebrow */}
          <motion.div
            {...fadeUp(0.1)}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#E8DDCB] shadow-xs mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#A38A70]" />
            <span className="text-[10.5px] sm:text-xs uppercase tracking-[0.28em] text-[#A38A70] font-semibold">
              {COMPANY_INFO.tagline}
            </span>
          </motion.div>

          {/* Large Two-Line Centered Headline */}
          <motion.h1
            {...fadeUp(0.2)}
            className="tracking-tight leading-[1.03]"
          >
            <span className="block font-sans text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] font-semibold text-[#292925]">
              Modern Homes.
            </span>
            <span className="block font-editorial-italic text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-normal text-[#A38A70] mt-1">
              Earthy Feels.
            </span>
          </motion.h1>

          {/* Centered Description */}
          <motion.p
            {...fadeUp(0.32)}
            className="mt-5 sm:mt-6 text-sm sm:text-base md:text-lg text-[#292925]/75 font-normal max-w-xl leading-relaxed"
          >
            Thoughtfully designed and expertly built homes that bring modern architecture and the warmth of nature together.
          </motion.p>

          {/* Single Prominent CTA */}
          <motion.div
            {...fadeUp(0.42)}
            className="mt-7 sm:mt-8"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#292925] hover:bg-[#A38A70] text-[#F7F5EF] text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 shadow-[0_12px_28px_-6px_rgba(41,41,37,0.28)] hover:shadow-[0_16px_34px_-6px_rgba(163,138,112,0.4)] hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Explore Our Projects</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          {/* Central Floating 3D Architectural Sculpture */}
          <div className="mt-4 sm:mt-6">
            <ArchitecturalSculpture />
          </div>
        </div>

        {/* Bottom Horizontal Information Strip */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative z-10 w-full border-t border-[#E8DDCB]/90 bg-white/70 backdrop-blur-md"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-4 md:gap-0 md:divide-x md:divide-[#D8C4A5]/60">
              {COMPANY_INFO.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2.5 px-2 sm:px-4 text-center"
                >
                  <span className="font-sans text-lg sm:text-xl lg:text-2xl font-semibold text-[#292925] tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#A38A70] font-semibold">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
