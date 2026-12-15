import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import { getPublishedProjectBySlug, getPublishedProjects } from "@/lib/cms/public-data";
import ProjectDetailView from "./ProjectDetailView";

export const revalidate = 60;

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const projects = await getPublishedProjects().catch(() => PROJECTS);
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    return {
      title: "Residence Not Found | Abode Builders",
    };
  }

  return {
    title: `${project.name} | Abode Builders — Luxury Architecture`,
    description: `${project.tagline}. Located in ${project.location}, featuring ${project.area} of bespoke architectural craft. Modern Homes. Earthy Feels.`,
    openGraph: {
      title: `${project.name} | Abode Builders`,
      description: project.tagline,
      images: [
        {
          url: project.heroImage,
          width: 1200,
          height: 630,
          alt: project.name,
        },
      ],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const projects = await getPublishedProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextIndex = (currentIndex + 1) % projects.length;
  const nextProject = projects[nextIndex];
  const relatedProjects = projects.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <ProjectDetailView
      project={project}
      nextProject={nextProject}
      relatedProjects={relatedProjects}
    />
  );
}
