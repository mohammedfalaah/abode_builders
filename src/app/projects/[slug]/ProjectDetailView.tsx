"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppSticky from "@/components/WhatsAppSticky";
import QuoteModal from "@/components/QuoteModal";
import StoryModal from "@/components/StoryModal";
import { ModalProvider, useModal } from "@/context/ModalContext";
import { Project, ProjectStory, CinematicReveal, CraftDetail } from "@/types";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MapPin,
  Calendar,
  Ruler,
  Compass,
  Layers,
  Sparkles,
  Check,
} from "lucide-react";

// Self-contained helper functions to ensure zero Turbopack module resolution or caching issues
function getProjectStories(project: Project): ProjectStory[] {
  if (project.stories && project.stories.length > 0) {
    return project.stories;
  }

  return [
    {
      id: "concept",
      number: "01",
      title: "THE CONCEPT",
      subtitle: "Site Harmony & Spatial Orientation",
      description: project.designConcept,
      highlights: [
        "Climate-responsive orientation maximizing daylight",
        "Natural air circulation across internal courtyards",
        "Dialogue with native topography and landscaping",
      ],
      image: project.gallery[0] || project.image,
      imageCaption: "Architectural concept capturing natural tropical light",
    },
    {
      id: "architecture",
      number: "02",
      title: "THE ARCHITECTURE",
      subtitle: "Geometric Clarity & Deep Overhangs",
      description: project.overview,
      highlights: [
        "Recessed fenestrations shielding against direct sun",
        "Cantilevered verandahs extending living spaces outdoors",
        "Volumetric play balancing intimacy and grandeur",
      ],
      image: project.gallery[1] || project.heroImage,
      imageCaption: "Volumetric spatial transitions between living zones",
    },
    {
      id: "materials",
      number: "03",
      title: "MATERIALS",
      subtitle: "Tactile Finishes That Age With Grace",
      description: `Constructed with honest, enduring materials: ${project.materials.map((m) => m.name).join(", ")}. Each chosen for longevity in Kerala's climate and organic patina.`,
      highlights: project.materials.map((m) => `${m.name}: ${m.description}`),
      image: project.gallery[2] || project.image,
      imageCaption: "Tactile materiality curated for natural aging",
    },
    {
      id: "living",
      number: "04",
      title: "LIVING EXPERIENCE",
      subtitle: "Seamless Indoor-Outdoor Living",
      description:
        "Every threshold dissolves into nature. Pocket sliding glass doors, private water features, and sheltered verandahs invite the outdoors into everyday family life.",
      highlights: [
        "Unobstructed views onto lush tropical foliage",
        "Evaporative cooling through water features",
        "Bespoke circadian illumination choreography",
      ],
      image: project.gallery[3] || project.heroImage,
      imageCaption: "Living spaces blending seamlessly with outdoor gardens",
    },
  ];
}

function getCinematicReveals(project: Project): CinematicReveal[] {
  if (project.cinematicReveals && project.cinematicReveals.length > 0) {
    return project.cinematicReveals;
  }

  return [
    {
      quote: "Architecture that embraces natural light.",
      subtext: "Morning sun filtering through hand-crafted architectural screens.",
      image: project.gallery[0] || project.heroImage,
    },
    {
      quote: "Materials that age beautifully with time.",
      subtext: "Natural stone, timber, and concrete patinating in harmony with the land.",
      image: project.gallery[1] || project.image,
    },
    {
      quote: "Where modern architecture meets living nature.",
      subtext: "A serene sanctuary designed for timeless everyday living.",
      image: project.gallery[2] || project.heroImage,
    },
  ];
}

function getCraftDetails(project: Project): CraftDetail[] {
  if (project.craftDetails && project.craftDetails.length > 0) {
    return project.craftDetails;
  }

  return project.materials.slice(0, 4).map((m, idx) => ({
    title: m.name,
    tag: idx === 0 ? "Structure" : idx === 1 ? "Envelope" : idx === 2 ? "Joinery" : "Surfaces",
    description: m.description,
    image: project.gallery[idx % project.gallery.length] || project.image,
  }));
}

interface ProjectDetailViewProps {
  project: Project;
  nextProject?: Project;
  relatedProjects: Project[];
}

function ProjectDetailViewContent({
  project,
  nextProject,
  relatedProjects,
}: ProjectDetailViewProps) {
  const { openQuote } = useModal();
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Derived content
  const stories = getProjectStories(project);
  const cinematicReveals = getCinematicReveals(project);
  const craftDetails = getCraftDetails(project);
  const allGalleryImages = [
    project.heroImage,
    ...project.gallery,
    ...stories.map((s) => s.image),
  ].filter((url, index, self) => self.indexOf(url) === index);

  // Scroll Progress Bar for Top of Page
  const { scrollYProgress } = useScroll();
  const heroImageScale = useTransform(scrollYProgress, [0, 0.25], [1, 1.15]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.2]);

  // Storytelling IntersectionObserver for Desktop Sticky Layout (zero scroll-handler layout thrashing)
  const storyRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const elements = storyRefs.current.filter(Boolean) as HTMLDivElement[];
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-story-index"));
            if (!Number.isNaN(idx)) {
              setActiveStoryIndex(idx);
            }
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    elements.forEach((el, idx) => {
      el.setAttribute("data-story-index", String(idx));
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [stories.length]);

  // Keyboard navigation for Lightbox
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") {
        setLightboxOpen(false);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % allGalleryImages.length);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex(
          (prev) => (prev - 1 + allGalleryImages.length) % allGalleryImages.length
        );
      }
    },
    [lightboxOpen, allGalleryImages.length]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    if (lightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [lightboxOpen, handleKeyDown]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const scrollToOverview = () => {
    const el = document.getElementById("project-overview");
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#252522] selection:bg-[#E8DDCC] selection:text-[#252522] flex flex-col justify-between">
      {/* Top Subtle Reading Progress Bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#8A7158] origin-left z-50 pointer-events-none"
      />

      {/* Floating Pill Navigation */}
      <Navbar />

      <main className="flex-1">
        {/* ========================================================================= */}
        {/* SECTION 1 — CINEMATIC PROJECT HERO                                        */}
        {/* ========================================================================= */}
        <section className="relative h-screen min-h-[700px] w-full flex flex-col justify-between overflow-hidden bg-[#171816] text-white">
          {/* Background Architectural Image with Cinematic Zoom */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              style={{ scale: heroImageScale }}
              initial={{ scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full"
            >
              <Image
                src={project.heroImage}
                alt={project.name}
                fill
                priority
                quality={95}
                className="object-cover object-center"
              />
            </motion.div>

            {/* Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/25" />
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/40" />
          </div>

          {/* Top Bar Spacer */}
          <div className="pt-28 sm:pt-32 px-4 sm:px-8 max-w-7xl mx-auto w-full z-10">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#E8DDCC] hover:text-white transition-colors font-medium bg-black/30 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Residences</span>
            </Link>
          </div>

          {/* Bottom Hero Editorial Typography */}
          <motion.div
            style={{ opacity: heroOpacity }}
            className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-16 sm:pb-24"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-4xl"
            >
              {/* Category Eyebrow */}
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2 h-2 rounded-full bg-[#E8DDCC]" />
                <span className="text-xs sm:text-sm uppercase tracking-[0.3em] text-[#E8DDCC] font-bold">
                  {project.category} Architecture
                </span>
                <span className="text-white/40">•</span>
                <span className="text-xs uppercase tracking-[0.2em] text-white/70">
                  {project.year}
                </span>
              </div>

              {/* Main Large Serif Title */}
              <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-white leading-[0.94]">
                {project.name}
              </h1>

              {/* Metadata Sub-Row */}
              <div className="mt-6 flex flex-wrap items-center gap-y-2 gap-x-6 text-sm text-white/85 font-light">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E8DDCC]" />
                  <span>{project.location}</span>
                </div>
                <span className="text-white/30 hidden sm:inline">•</span>
                <span>{project.area} Built Area</span>
                <span className="text-white/30 hidden sm:inline">•</span>
                <span className="italic text-[#E8DDCC]">{project.tagline}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Subtle "SCROLL TO EXPLORE" Indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center">
            <button
              onClick={scrollToOverview}
              className="group flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#E8DDCC] hover:text-white transition-colors focus:outline-none"
              aria-label="Scroll to overview"
            >
              <span>Scroll to Explore</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-4 h-7 rounded-full border border-white/30 flex items-start justify-center p-1"
              >
                <div className="w-1 h-2 rounded-full bg-[#E8DDCC]" />
              </motion.div>
            </button>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 2 — PROJECT INTRODUCTION (Editorial Whitespace)                   */}
        {/* ========================================================================= */}
        <section
          id="project-overview"
          className="py-24 sm:py-36 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#F8F6F1]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column (5 cols): Large Serif Headline */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#8A7158] font-bold block">
                01 / Project Overview
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#252522] leading-[1.08] tracking-tight">
                {project.headline || "A Home Rooted in Nature."}
              </h2>
              <div className="w-16 h-[1.5px] bg-[#8A7158] mt-6" />
            </div>

            {/* Right Column (7 cols): Editorial Prose */}
            <div className="lg:col-span-7 space-y-6 text-[#252522]/85 text-base sm:text-lg lg:text-xl font-light leading-relaxed">
              <p>{project.overview}</p>
              <p className="text-sm sm:text-base text-[#252522]/75 font-normal">
                {project.designConcept}
              </p>
            </div>
          </div>

          {/* Minimalist Metadata Bar */}
          <div className="mt-20 pt-10 pb-8 border-y border-[#E8DDCC]">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 sm:gap-6">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8A7158] font-bold mb-1.5">
                  Location
                </span>
                <span className="font-serif text-xl sm:text-2xl text-[#252522]">
                  {project.location}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8A7158] font-bold mb-1.5">
                  Project Type
                </span>
                <span className="font-serif text-xl sm:text-2xl text-[#252522]">
                  {project.clientType || "Private Residence"}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8A7158] font-bold mb-1.5">
                  Built-up Area
                </span>
                <span className="font-serif text-xl sm:text-2xl text-[#252522]">
                  {project.area}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8A7158] font-bold mb-1.5">
                  Completion Year
                </span>
                <span className="font-serif text-xl sm:text-2xl text-[#252522]">
                  {project.year}
                </span>
              </div>
              <div className="flex flex-col col-span-2 md:col-span-1">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#8A7158] font-bold mb-1.5">
                  Architecture Style
                </span>
                <span className="font-serif text-xl sm:text-2xl text-[#252522]">
                  {project.architecturalStyle || "Tropical Contemporary"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3 — STICKY IMAGE STORYTELLING (Desktop Sticky / Mobile Stacked)   */}
        {/* ========================================================================= */}
        <section className="py-24 sm:py-32 bg-white border-y border-[#E8DDCC] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8A7158] font-bold block mb-2">
              02 / Architectural Narrative
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#252522] tracking-tight">
              The Story of the Residence.
            </h2>
          </div>

          {/* Desktop 2-Column Sticky Storytelling */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            {/* Left: Sticky Image Container */}
            <div className="lg:col-span-6 sticky top-24 h-[72vh] rounded-[24px] overflow-hidden border border-[#E8DDCC] shadow-2xl bg-[#F8F6F1] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStoryIndex}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full cursor-pointer group"
                  onClick={() => openLightbox(activeStoryIndex)}
                >
                  <Image
                    src={stories[activeStoryIndex]?.image || project.image}
                    alt={stories[activeStoryIndex]?.title || project.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Caption & Plate Pill */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                    <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-xs">
                      <span className="text-[#E8DDCC] font-bold uppercase tracking-wider mr-2">
                        {stories[activeStoryIndex]?.number}
                      </span>
                      <span>{stories[activeStoryIndex]?.title}</span>
                    </div>

                    <div className="w-9 h-9 rounded-full bg-white/90 text-[#252522] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Scrolling Story Sections */}
            <div className="lg:col-span-6 space-y-24 py-8">
              {stories.map((story, idx) => (
                <div
                  key={story.id}
                  ref={(el) => {
                    storyRefs.current[idx] = el;
                  }}
                  id={`story-${story.id}`}
                  className={`min-h-[55vh] flex flex-col justify-center transition-opacity duration-500 ${
                    activeStoryIndex === idx ? "opacity-100" : "opacity-45"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-mono font-bold text-[#8A7158]">
                      {story.number}
                    </span>
                    <span className="w-6 h-[1px] bg-[#8A7158]" />
                    <span className="text-xs uppercase tracking-[0.2em] text-[#8A7158] font-bold">
                      {story.title}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl text-[#252522] mt-1 leading-tight">
                    {story.subtitle}
                  </h3>

                  <p className="mt-4 text-base sm:text-lg text-[#252522]/80 leading-relaxed font-normal">
                    {story.description}
                  </p>

                  {/* Story Highlights */}
                  {story.highlights && story.highlights.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-[#E8DDCC] space-y-2.5">
                      {story.highlights.map((h, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#252522]/75">
                          <Check className="w-4 h-4 text-[#777B63] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Stacked Storytelling Layout */}
          <div className="block lg:hidden max-w-7xl mx-auto px-4 sm:px-6 space-y-16">
            {stories.map((story, idx) => (
              <div
                key={story.id}
                className="rounded-3xl bg-[#F8F6F1] border border-[#E8DDCC] overflow-hidden shadow-md"
              >
                <div
                  className="relative aspect-[16/10] w-full cursor-pointer"
                  onClick={() => openLightbox(idx)}
                >
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[11px] uppercase tracking-wider font-bold">
                    {story.number} • {story.title}
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="font-serif text-2xl text-[#252522]">
                    {story.subtitle}
                  </h3>
                  <p className="mt-3 text-sm text-[#252522]/80 leading-relaxed">
                    {story.description}
                  </p>
                  <div className="mt-5 pt-5 border-t border-[#E8DDCC] space-y-2">
                    {story.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-[#252522]/75">
                        <Check className="w-3.5 h-3.5 text-[#777B63] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 4 — FULL-SCREEN CINEMATIC IMAGE REVEALS                           */}
        {/* ========================================================================= */}
        <section className="space-y-6 sm:space-y-10 my-12 sm:my-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#8A7158] font-bold block mb-2">
              03 / Visual Immersion
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#252522]">
              Spaces Shaped by Light & Earth.
            </h2>
          </div>

          {cinematicReveals.map((reveal, idx) => (
            <div
              key={idx}
              className="relative min-h-[75vh] sm:min-h-[88vh] rounded-[28px] overflow-hidden flex items-end p-6 sm:p-12 lg:p-16 border border-[#E8DDCC] group cursor-pointer shadow-lg"
              onClick={() => openLightbox(idx % allGalleryImages.length)}
            >
              <Image
                src={reveal.image}
                alt={reveal.quote}
                fill
                quality={90}
                className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <div className="relative z-10 max-w-2xl text-white">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#E8DDCC] font-bold block mb-2">
                  Plate 0{idx + 1}
                </span>
                <p className="font-serif text-2xl sm:text-4xl lg:text-5xl text-white leading-tight font-light">
                  &ldquo;{reveal.quote}&rdquo;
                </p>
                {reveal.subtext && (
                  <p className="mt-3 text-xs sm:text-sm text-white/80 font-light max-w-lg">
                    {reveal.subtext}
                  </p>
                )}
              </div>

              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>
          ))}
        </section>

        {/* ========================================================================= */}
        {/* SECTION 5 — PROJECT DETAILS (Minimalist Specification Table)               */}
        {/* ========================================================================= */}
        <section className="py-24 bg-white border-y border-[#E8DDCC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#8A7158] font-bold block mb-2">
                04 / Architectural Specifications
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#252522]">
                Technical Craft & Dimension.
              </h2>
            </div>

            {/* Minimalist Editorial Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6 text-sm">
              <div className="py-4 border-b border-[#E8DDCC] flex items-center justify-between">
                <span className="text-[#8A7158] uppercase tracking-wider text-xs font-bold">
                  Location
                </span>
                <span className="font-semibold text-[#252522]">{project.location}</span>
              </div>
              <div className="py-4 border-b border-[#E8DDCC] flex items-center justify-between">
                <span className="text-[#8A7158] uppercase tracking-wider text-xs font-bold">
                  Typology
                </span>
                <span className="font-semibold text-[#252522]">
                  {project.clientType || "Private Residence"}
                </span>
              </div>
              <div className="py-4 border-b border-[#E8DDCC] flex items-center justify-between">
                <span className="text-[#8A7158] uppercase tracking-wider text-xs font-bold">
                  Built-up Area
                </span>
                <span className="font-semibold text-[#252522]">{project.area}</span>
              </div>
              <div className="py-4 border-b border-[#E8DDCC] flex items-center justify-between">
                <span className="text-[#8A7158] uppercase tracking-wider text-xs font-bold">
                  Site Footprint
                </span>
                <span className="font-semibold text-[#252522]">
                  {project.siteFootprint || "24 Cents (10,450 sq.ft)"}
                </span>
              </div>
              <div className="py-4 border-b border-[#E8DDCC] flex items-center justify-between">
                <span className="text-[#8A7158] uppercase tracking-wider text-xs font-bold">
                  Completion Year
                </span>
                <span className="font-semibold text-[#252522]">{project.year}</span>
              </div>
              <div className="py-4 border-b border-[#E8DDCC] flex items-center justify-between">
                <span className="text-[#8A7158] uppercase tracking-wider text-xs font-bold">
                  Architecture Style
                </span>
                <span className="font-semibold text-[#252522]">
                  {project.architecturalStyle || "Tropical Contemporary"}
                </span>
              </div>
              <div className="py-4 border-b border-[#E8DDCC] flex items-center justify-between">
                <span className="text-[#8A7158] uppercase tracking-wider text-xs font-bold">
                  Construction Duration
                </span>
                <span className="font-semibold text-[#252522]">
                  {project.constructionDuration || "14 Months"}
                </span>
              </div>
              <div className="py-4 border-b border-[#E8DDCC] flex items-center justify-between">
                <span className="text-[#8A7158] uppercase tracking-wider text-xs font-bold">
                  Passive Energy Strategy
                </span>
                <span className="font-semibold text-[#252522]">
                  Sunken Wind Court & Microclimate Mass
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 6 — ARCHITECTURAL GALLERY (Asymmetric Masonry & Lightbox)         */}
        {/* ========================================================================= */}
        <section className="py-24 sm:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4 pb-6 border-b border-[#E8DDCC]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#8A7158] font-bold block mb-2">
                05 / Visual Documentation
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#252522]">
                Curated Photographic Plates.
              </h2>
            </div>
            <span className="text-xs text-[#8A7158] uppercase tracking-widest font-bold">
              Click any image to enlarge
            </span>
          </div>

          {/* Asymmetrical Editorial Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
            {allGalleryImages.slice(0, 7).map((imgUrl, idx) => {
              // Asymmetric spanning logic:
              // Index 0: 8 cols
              // Index 1: 4 cols
              // Index 2: 4 cols
              // Index 3: 4 cols
              // Index 4: 4 cols
              // Index 5: 6 cols
              // Index 6: 6 cols
              const spanClass =
                idx === 0
                  ? "md:col-span-8 aspect-[16/10]"
                  : idx === 1
                  ? "md:col-span-4 aspect-[4/5]"
                  : idx === 2
                  ? "md:col-span-4 aspect-square"
                  : idx === 3
                  ? "md:col-span-4 aspect-square"
                  : idx === 4
                  ? "md:col-span-4 aspect-square"
                  : "md:col-span-6 aspect-[16/10]";

              return (
                <div
                  key={idx}
                  onClick={() => openLightbox(idx)}
                  className={`relative rounded-[22px] overflow-hidden border border-[#E8DDCC] group cursor-pointer shadow-sm hover:shadow-xl transition-all ${spanClass}`}
                >
                  <Image
                    src={imgUrl}
                    alt={`${project.name} photographic plate 0${idx + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] uppercase tracking-wider text-[#252522] font-bold shadow-sm">
                    Plate 0{idx + 1}
                  </div>

                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#252522] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 7 — DESIGN DETAILS (Craft & Finishes)                             */}
        {/* ========================================================================= */}
        <section className="py-24 bg-[#E8DDCC]/25 border-y border-[#E8DDCC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#8A7158] font-bold block mb-2">
                06 / Tactile Details & Finishes
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#252522]">
                Architectural Joinery & Materiality.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {craftDetails.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl bg-white border border-[#E8DDCC] overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#E8DDCC] text-[#252522] text-[10px] uppercase font-bold tracking-wider">
                      {item.tag}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl text-[#252522] font-bold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#252522]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 8 — PROJECT ENDING (Cinematic Climax & CTA)                       */}
        {/* ========================================================================= */}
        <section className="relative min-h-[75vh] w-full flex items-center justify-center overflow-hidden bg-[#171816] text-white py-24 sm:py-32">
          <Image
            src={project.heroImage}
            alt="Abode Residence Ending"
            fill
            quality={90}
            className="object-cover object-center opacity-40 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/80" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#E8DDCC] font-bold block mb-4">
              07 / Timeless Dwelling
            </span>

            <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-tight text-white">
              A Thoughtful Space. <br />
              <span className="italic text-[#E8DDCC]">A Timeless Home.</span>
            </h2>

            <div className="w-16 h-[1.5px] bg-[#E8DDCC] mx-auto my-6" />

            <p className="text-base sm:text-xl text-white/85 font-light max-w-2xl mx-auto leading-relaxed">
              Have a plot or architectural vision in mind? Let us craft a home that reflects your lifestyle, values, and connection to the earth.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => openQuote(`Inspired by ${project.name}`)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-[#E8DDCC] text-[#252522] font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl hover:scale-105 active:scale-95"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <Link
                href="/projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold text-xs uppercase tracking-widest transition-all backdrop-blur-md"
              >
                <span>Explore All Works</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 9 — NEXT PROJECT TRANSITION                                       */}
        {/* ========================================================================= */}
        {nextProject && (
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group block relative min-h-[48vh] sm:min-h-[55vh] overflow-hidden border-t border-[#E8DDCC]"
            aria-label={`Navigate to Next Project: ${nextProject.name}`}
          >
            <Image
              src={nextProject.heroImage}
              alt={nextProject.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
            />
            <div className="absolute inset-0 bg-black/65 group-hover:bg-black/55 transition-colors duration-500" />

            <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-start text-white">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#E8DDCC] font-bold mb-2">
                <span>Next Project</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </span>

              <h3 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white group-hover:text-[#E8DDCC] transition-colors leading-tight">
                {nextProject.name}
              </h3>

              <p className="mt-2 text-sm text-white/80 font-light">
                {nextProject.location} • {nextProject.category} Architecture
              </p>
            </div>
          </Link>
        )}
      </main>

      {/* Global Modals & WhatsApp Consultation */}
      <Footer />
      <WhatsAppSticky />
      <QuoteModal />
      <StoryModal />

      {/* ========================================================================= */}
      {/* FULLSCREEN LIGHTBOX MODAL (Keyboard & Mobile Friendly)                    */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top Bar: Counter & Close */}
            <div className="flex items-center justify-between text-white/80 z-20">
              <span className="text-xs uppercase tracking-[0.2em] font-mono">
                Plate 0{lightboxIndex + 1} of 0{allGalleryImages.length} • {project.name}
              </span>
              <button
                onClick={() => setLightboxOpen(false)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Image Container */}
            <div className="relative flex-1 w-full max-h-[82vh] my-auto flex items-center justify-center overflow-hidden">
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full"
              >
                <Image
                  src={allGalleryImages[lightboxIndex]}
                  alt={`${project.name} enlarged plate`}
                  fill
                  quality={95}
                  className="object-contain"
                />
              </motion.div>

              {/* Prev Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (prev) =>
                      (prev - 1 + allGalleryImages.length) % allGalleryImages.length
                  );
                }}
                className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center transition-all hover:scale-105"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Next Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (prev) => (prev + 1) % allGalleryImages.length
                  );
                }}
                className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/50 hover:bg-black/80 border border-white/20 text-white flex items-center justify-center transition-all hover:scale-105"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Bottom Keyboard Hint */}
            <div className="text-center text-white/50 text-[11px] tracking-widest uppercase">
              Use arrow keys ← → to browse • Press ESC to exit
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProjectDetailView(props: ProjectDetailViewProps) {
  return (
    <ModalProvider>
      <ProjectDetailViewContent {...props} />
    </ModalProvider>
  );
}
