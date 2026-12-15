"use client";

import React from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import { ModalProvider } from "@/context/ModalContext";
import { Project, Service, TeamMember, Testimonial } from "@/types";
import { PublicHomepageSection, PublicStatistic } from "@/lib/cms/public-data";

// Dynamically lazy-load below-the-fold sections & modals to reduce initial JS bundle size
const Philosophy = dynamic(() => import("@/components/Philosophy"));
const FeaturedProjects = dynamic(() => import("@/components/FeaturedProjects"));
const Showcase = dynamic(() => import("@/components/Showcase"));
const Services = dynamic(() => import("@/components/Services"));
const Process = dynamic(() => import("@/components/Process"));
const Team = dynamic(() => import("@/components/Team"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const CTA = dynamic(() => import("@/components/CTA"));
const Contact = dynamic(() => import("@/components/Contact"));
const Footer = dynamic(() => import("@/components/Footer"));
const QuoteModal = dynamic(() => import("@/components/QuoteModal"), { ssr: false });
const StoryModal = dynamic(() => import("@/components/StoryModal"), { ssr: false });
const WhatsAppSticky = dynamic(() => import("@/components/WhatsAppSticky"), { ssr: false });

interface HomeClientProps {
  projects: Project[];
  teamMembers: TeamMember[];
  services: Service[];
  testimonials: Testimonial[];
  stats: PublicStatistic[];
  homepageMap: Record<string, PublicHomepageSection>;
}

export default function HomeClient({
  projects,
  teamMembers,
  services,
  testimonials,
  stats,
  homepageMap,
}: HomeClientProps) {
  const isVisible = (key: string) =>
    homepageMap[key] ? homepageMap[key].is_visible : true;

  return (
    <ModalProvider>
      <div className="min-h-screen bg-[#F8F6F1] text-[#252522] flex flex-col selection:bg-[#E8DDCC] selection:text-[#252522]">
        <Navbar />
        {isVisible("hero") && (
          <Hero stats={stats} heroContent={homepageMap["hero"]?.content} />
        )}
        {isVisible("about") && <About />}
        {isVisible("philosophy") && <Philosophy />}
        {isVisible("featured_projects") && (
          <FeaturedProjects projects={projects} />
        )}
        <Showcase />
        {isVisible("services") && <Services services={services} />}
        {isVisible("process") && <Process />}
        {isVisible("team") && <Team members={teamMembers} />}
        {isVisible("testimonials") && (
          <Testimonials testimonials={testimonials} />
        )}
        {isVisible("cta") && <CTA />}
        <Contact />
        <Footer />
        <QuoteModal />
        <StoryModal />
        <WhatsAppSticky />
      </div>
    </ModalProvider>
  );
}
