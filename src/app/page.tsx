import React from "react";
import HomeClient from "@/components/HomeClient";
import {
  getPublishedProjects,
  getActiveTeamMembers,
  getPublishedServices,
  getPublishedTestimonials,
  getWebsiteStatistics,
  getHomepageContentMap,
} from "@/lib/cms/public-data";

export const revalidate = 60;

export default async function Home() {
  const [projects, teamMembers, services, testimonials, stats, homepageMap] =
    await Promise.all([
      getPublishedProjects(),
      getActiveTeamMembers(),
      getPublishedServices(),
      getPublishedTestimonials(),
      getWebsiteStatistics(),
      getHomepageContentMap(),
    ]);

  return (
    <HomeClient
      projects={projects}
      teamMembers={teamMembers}
      services={services}
      testimonials={testimonials}
      stats={stats}
      homepageMap={homepageMap}
    />
  );
}
