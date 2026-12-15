import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const resetPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

export const changePasswordSchema = z
  .object({
    newPassword: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const projectSchema = z.object({
  title: z.string().min(2, "Project title is required"),
  slug: z
    .string()
    .min(2, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must use lowercase letters, numbers, and hyphens"),
  tagline: z.string().optional().default(""),
  headline: z.string().optional().default(""),
  short_description: z.string().optional().default(""),
  full_description: z.string().optional().default(""),
  category_name: z.string().min(1, "Category is required"),
  categories: z.array(z.string()).default(["Residential"]),
  project_type: z.string().min(1, "Project type is required"),
  location: z.string().min(2, "Location is required"),
  city: z.string().min(2, "City is required"),
  completion_year: z.string().min(4, "Completion year is required"),
  built_up_area: z.string().min(2, "Built-up area is required"),
  site_footprint: z.string().optional().default(""),
  architecture_style: z.string().optional().default("Tropical Contemporary"),
  project_status: z.enum(["Completed", "Ongoing", "Featured", "Concept"]).default("Completed"),
  construction_duration: z.string().optional().default("14 Months"),
  hero_image: z.string().url("Valid hero image URL is required"),
  thumbnail_image: z.string().url("Valid thumbnail image URL is required"),
  overview: z.string().optional().default(""),
  design_concept: z.string().optional().default(""),
  living_experience: z.string().optional().default(""),
  architecture_details: z
    .array(z.object({ title: z.string(), detail: z.string() }))
    .default([]),
  materials_used: z
    .array(z.object({ name: z.string(), description: z.string() }))
    .default([]),
  stats: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  seo_title: z.string().optional().default(""),
  seo_description: z.string().optional().default(""),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
  sort_order: z.coerce.number().int().default(0),
});

export const categorySchema = z.object({
  name: z.string().min(2, "Category name is required"),
  slug: z
    .string()
    .min(2, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers, and hyphens only"),
  description: z.string().optional().default(""),
  sort_order: z.coerce.number().int().default(0),
  is_active: z.boolean().default(true),
});

export const teamMemberSchema = z.object({
  full_name: z.string().min(2, "Full name is required"),
  designation: z.string().min(2, "Designation is required"),
  discipline: z.string().min(2, "Discipline is required"),
  experience: z.string().min(1, "Experience is required"),
  location: z.string().min(2, "Location is required"),
  profile_photograph: z.string().url("Valid photograph URL is required"),
  short_bio: z.string().min(10, "Short bio is required"),
  full_biography: z.string().optional().default(""),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  linkedin_url: z.string().url("Invalid LinkedIn URL").optional().or(z.literal("")),
  display_order: z.coerce.number().int().default(0),
  is_active: z.boolean().default(true),
});

export const serviceSchema = z.object({
  number: z.string().min(1, "Number is required"),
  name: z.string().min(2, "Service name is required"),
  slug: z
    .string()
    .min(2, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers, and hyphens only"),
  short_description: z.string().min(10, "Short description is required"),
  full_description: z.string().min(10, "Full description is required"),
  service_image: z.string().url("Valid image URL is required"),
  icon: z.string().optional().default("Compass"),
  features: z.array(z.string()).default([]),
  deliverables: z.array(z.string()).default([]),
  display_order: z.coerce.number().int().default(0),
  is_published: z.boolean().default(true),
});

export const testimonialSchema = z.object({
  customer_name: z.string().min(2, "Customer name is required"),
  role_or_designation: z.string().optional().default(""),
  customer_photograph: z.string().url("Invalid URL").optional().or(z.literal("")),
  project_image: z.string().url("Invalid URL").optional().or(z.literal("")),
  project_name: z.string().min(2, "Project name is required"),
  location: z.string().min(2, "Location is required"),
  year: z.string().optional().default("2024"),
  testimonial_content: z.string().min(10, "Testimonial content is required"),
  full_review: z.string().optional().default(""),
  rating: z.coerce.number().int().min(1).max(5).default(5),
  display_order: z.coerce.number().int().default(0),
  is_published: z.boolean().default(true),
});

export const publicEnquirySchema = z.object({
  customer_name: z.string().min(2, "Full name is required"),
  phone_number: z
    .string()
    .regex(/^[0-9+ -]{8,16}$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  project_location: z.string().min(2, "Project location is required"),
  project_type: z.string().min(2, "Project type is required"),
  estimated_budget: z.string().optional().default(""),
  message: z.string().min(5, "Please share a few details about your project"),
  source: z.string().optional().default("website_contact"),
});

export const enquiryStatusSchema = z.object({
  status: z.enum(["new", "contacted", "follow_up", "converted", "closed"]),
});

export const enquiryNoteSchema = z.object({
  note: z.string().min(2, "Note cannot be empty"),
});

export const websiteSettingsSchema = z.object({
  company_name: z.string().min(2),
  legal_name: z.string().min(2),
  tagline: z.string().min(2),
  statement: z.string().min(2),
  description: z.string().min(10),
  logo_url: z.string().min(1),
  favicon_url: z.string().min(1),
  phone: z.string().min(6),
  secondary_phone: z.string().optional().default(""),
  whatsapp: z.string().min(6),
  whatsapp_message: z.string().optional().default(""),
  email: z.string().email(),
  office_address: z.string().min(5),
  google_maps_url: z.string().url().optional().or(z.literal("")),
  google_maps_embed: z.string().optional().default(""),
  instagram_url: z.string().optional().default(""),
  facebook_url: z.string().optional().default(""),
  linkedin_url: z.string().optional().default(""),
  youtube_url: z.string().optional().default(""),
  footer_description: z.string().optional().default(""),
  copyright_text: z.string().min(2),
});

export const pageSeoSchema = z.object({
  page_key: z.string().min(1),
  page_label: z.string().min(1),
  seo_title: z.string().min(2, "SEO Title is required"),
  meta_description: z.string().min(10, "Meta Description is required"),
  og_image: z.string().optional().default(""),
  canonical_url: z.string().optional().default(""),
  robots_index: z.boolean().default(true),
});
