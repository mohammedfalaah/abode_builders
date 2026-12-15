"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Philosophy from "@/components/Philosophy";
import FeaturedProjects from "@/components/FeaturedProjects";
import Showcase from "@/components/Showcase";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import QuoteModal from "@/components/QuoteModal";
import StoryModal from "@/components/StoryModal";
import WhatsAppSticky from "@/components/WhatsAppSticky";
import { ModalProvider } from "@/context/ModalContext";
import { Project, Service, TeamMember, Testimonial } from "@/types";
import { PublicHomepageSection, PublicStatistic } from "@/lib/cms/public-data";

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
