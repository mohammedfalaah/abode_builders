import React from "react";
import ProjectsClient from "./ProjectsClient";
import { getPublishedProjects } from "@/lib/cms/public-data";

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();
  return <ProjectsClient projects={projects} />;
}
