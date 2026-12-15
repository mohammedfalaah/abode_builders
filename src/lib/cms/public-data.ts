import { unstable_cache } from "next/cache";
import { createPublicSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { PROJECTS } from "@/data/projects";
import { TEAM_MEMBERS } from "@/data/team";
import { SERVICES } from "@/data/services";
import { TESTIMONIALS } from "@/data/testimonials";
import { COMPANY_INFO } from "@/data/company";
import { Project, Service, TeamMember, Testimonial } from "@/types";

export interface PublicHomepageSection {
  section_key: string;
  section_name: string;
  is_visible: boolean;
  sort_order: number;
  content: Record<string, string>;
}

export interface PublicStatistic {
  key: string;
  value: string;
  label: string;
  note: string;
  sort_order: number;
}

export const getPublishedProjects = unstable_cache(
  async (): Promise<Project[]> => {
    if (!isSupabaseConfigured()) return PROJECTS;
    try {
      const supabase = createPublicSupabaseClient();
      if (!supabase) return PROJECTS;

      const { data, error } = await supabase
        .from("projects")
        .select(
          "id, slug, title, tagline, headline, short_description, full_description, category_name, categories, project_type, location, city, completion_year, built_up_area, site_footprint, architecture_style, project_status, construction_duration, hero_image, thumbnail_image, overview, design_concept, architecture_details, materials_used, stats, stories, is_featured, project_gallery(image_url, sort_order)"
        )
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (error || !data || data.length === 0) return PROJECTS;

      return data.map((row) => {
        const galleryRows = Array.isArray(row.project_gallery)
          ? [...row.project_gallery].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
          : [];
        const galleryUrls = galleryRows.map((g) => g.image_url).filter(Boolean);

        return {
          id: row.id,
          slug: row.slug,
          name: row.title,
          tagline: row.tagline || row.short_description || "",
          headline: row.headline || undefined,
          category: (row.category_name || "Residential") as Project["category"],
          categories:
            Array.isArray(row.categories) && row.categories.length > 0
              ? row.categories
              : [row.category_name || "Residential"],
          location: row.location,
          city: row.city,
          year: row.completion_year,
          area: row.built_up_area,
          siteFootprint: row.site_footprint || undefined,
          status: (row.project_status || "Completed") as Project["status"],
          architecturalStyle: row.architecture_style || undefined,
          clientType: row.project_type || undefined,
          constructionDuration: row.construction_duration || undefined,
          featured: Boolean(row.is_featured),
          image: row.thumbnail_image || row.hero_image,
          heroImage: row.hero_image,
          gallery:
            galleryUrls.length > 0
              ? galleryUrls
              : [row.hero_image, row.thumbnail_image].filter(Boolean),
          overview: row.overview || row.full_description || "",
          designConcept: row.design_concept || "",
          materials: Array.isArray(row.materials_used) ? row.materials_used : [],
          architecturalDetails: Array.isArray(row.architecture_details)
            ? row.architecture_details
            : [],
          stats: Array.isArray(row.stats) ? row.stats : [],
          stories:
            Array.isArray(row.stories) && row.stories.length > 0
              ? row.stories
              : undefined,
        };
      });
    } catch {
      return PROJECTS;
    }
  },
  ["public-published-projects"],
  { revalidate: 60, tags: ["cms-content"] }
);

export async function getPublishedProjectBySlug(slug: string): Promise<Project | null> {
  const all = await getPublishedProjects();
  return all.find((p) => p.slug === slug) || null;
}

export const getActiveTeamMembers = unstable_cache(
  async (): Promise<TeamMember[]> => {
    if (!isSupabaseConfigured()) return TEAM_MEMBERS;
    try {
      const supabase = createPublicSupabaseClient();
      if (!supabase) return TEAM_MEMBERS;

      const { data, error } = await supabase
        .from("team_members")
        .select(
          "id, full_name, designation, discipline, experience, location, short_bio, profile_photograph, linkedin_url"
        )
        .eq("is_active", true)
        .order("display_order", { ascending: true });

      if (error || !data || data.length === 0) return TEAM_MEMBERS;

      return data.map((row) => ({
        id: row.id,
        name: row.full_name,
        role: row.designation,
        discipline: row.discipline,
        experience: row.experience,
        location: row.location,
        bio: row.short_bio,
        image: row.profile_photograph,
        linkedin: row.linkedin_url || undefined,
      }));
    } catch {
      return TEAM_MEMBERS;
    }
  },
  ["public-active-team"],
  { revalidate: 60, tags: ["cms-content"] }
);

export const getPublishedServices = unstable_cache(
  async (): Promise<Service[]> => {
    if (!isSupabaseConfigured()) return SERVICES;
    try {
      const supabase = createPublicSupabaseClient();
      if (!supabase) return SERVICES;

      const { data, error } = await supabase
        .from("services")
        .select(
          "id, slug, number, name, short_description, full_description, service_image, features, deliverables"
        )
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (error || !data || data.length === 0) return SERVICES;

      return data.map((row) => ({
        id: row.slug || row.id,
        number: row.number,
        title: row.name,
        shortDesc: row.short_description,
        fullDesc: row.full_description,
        image: row.service_image,
        features: Array.isArray(row.features) ? row.features : [],
        deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
      }));
    } catch {
      return SERVICES;
    }
  },
  ["public-published-services"],
  { revalidate: 60, tags: ["cms-content"] }
);

export const getPublishedTestimonials = unstable_cache(
  async (): Promise<Testimonial[]> => {
    if (!isSupabaseConfigured()) return TESTIMONIALS;
    try {
      const supabase = createPublicSupabaseClient();
      if (!supabase) return TESTIMONIALS;

      const { data, error } = await supabase
        .from("testimonials")
        .select(
          "id, customer_name, role_or_designation, project_name, location, year, testimonial_content, full_review, rating, customer_photograph, project_image"
        )
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (error || !data || data.length === 0) return TESTIMONIALS;

      return data.map((row) => ({
        id: row.id,
        clientName: row.customer_name,
        roleOrDesignation: row.role_or_designation || "",
        projectName: row.project_name,
        location: row.location,
        year: row.year || "2024",
        quote: row.testimonial_content,
        fullReview: row.full_review || row.testimonial_content,
        rating: row.rating || 5,
        image:
          row.customer_photograph ||
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
        projectImage:
          row.project_image ||
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
      }));
    } catch {
      return TESTIMONIALS;
    }
  },
  ["public-published-testimonials"],
  { revalidate: 60, tags: ["cms-content"] }
);

export const getWebsiteStatistics = unstable_cache(
  async (): Promise<PublicStatistic[]> => {
    const fallback = COMPANY_INFO.stats.map((s, idx) => ({
      key: `stat_${idx}`,
      value: s.value,
      label: s.label,
      note: s.note,
      sort_order: idx + 1,
    }));

    if (!isSupabaseConfigured()) return fallback;
    try {
      const supabase = createPublicSupabaseClient();
      if (!supabase) return fallback;

      const { data, error } = await supabase
        .from("website_statistics")
        .select("key, value, label, note, sort_order")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (error || !data || data.length === 0) return fallback;
      return data;
    } catch {
      return fallback;
    }
  },
  ["public-website-statistics"],
  { revalidate: 60, tags: ["cms-content"] }
);

export const getWebsiteSettings = unstable_cache(
  async () => {
    if (!isSupabaseConfigured()) return null;
    try {
      const supabase = createPublicSupabaseClient();
      if (!supabase) return null;

      const { data, error } = await supabase
        .from("website_settings")
        .select(
          "company_name, tagline, statement, description, logo_url, phone, secondary_phone, whatsapp, whatsapp_message, email, office_address, google_maps_url, google_maps_embed, instagram_url, facebook_url, linkedin_url, youtube_url, footer_description, copyright_text"
        )
        .eq("key", "global")
        .single();

      if (error || !data) return null;
      return data;
    } catch {
      return null;
    }
  },
  ["public-website-settings"],
  { revalidate: 60, tags: ["cms-content"] }
);

export const getHomepageContentMap = unstable_cache(
  async (): Promise<Record<string, PublicHomepageSection>> => {
    if (!isSupabaseConfigured()) return {};
    try {
      const supabase = createPublicSupabaseClient();
      if (!supabase) return {};

      const { data, error } = await supabase
        .from("homepage_content")
        .select("section_key, section_name, is_visible, sort_order, content")
        .order("sort_order", { ascending: true });

      if (error || !data) return {};
      const map: Record<string, PublicHomepageSection> = {};
      for (const row of data) {
        map[row.section_key] = row;
      }
      return map;
    } catch {
      return {};
    }
  },
  ["public-homepage-content"],
  { revalidate: 60, tags: ["cms-content"] }
);
