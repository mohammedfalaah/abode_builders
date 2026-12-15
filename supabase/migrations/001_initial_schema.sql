-- ============================================================================
-- ABODE BUILDERS — COMPLETE CMS DATABASE SCHEMA, INDEXES, SEED & RLS POLICIES
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ----------------------------------------------------------------------------
-- 1. ADMIN ROLES & PROFILES
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_roles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  role_key TEXT UNIQUE NOT NULL CHECK (role_key IN ('super_admin', 'editor')),
  label TEXT NOT NULL,
  description TEXT,
  permissions JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL DEFAULT 'Abode Admin',
  role TEXT NOT NULL DEFAULT 'editor' REFERENCES public.admin_roles(role_key),
  avatar_url TEXT,
  phone TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- ----------------------------------------------------------------------------
-- 2. PROJECT CATEGORIES & PROJECTS & GALLERY
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.project_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_categories_slug ON public.project_categories(slug);
CREATE INDEX IF NOT EXISTS idx_project_categories_order ON public.project_categories(sort_order);

CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  tagline TEXT,
  headline TEXT,
  short_description TEXT,
  full_description TEXT,
  category_id UUID REFERENCES public.project_categories(id) ON DELETE SET NULL,
  category_name TEXT NOT NULL DEFAULT 'Residential',
  categories TEXT[] NOT NULL DEFAULT ARRAY['Residential'],
  project_type TEXT NOT NULL DEFAULT 'Private Residence',
  location TEXT NOT NULL,
  city TEXT NOT NULL,
  completion_year TEXT NOT NULL DEFAULT '2024',
  built_up_area TEXT NOT NULL DEFAULT '4,500 sq.ft',
  site_footprint TEXT,
  architecture_style TEXT DEFAULT 'Tropical Contemporary',
  project_status TEXT NOT NULL DEFAULT 'Completed' CHECK (project_status IN ('Completed', 'Ongoing', 'Featured', 'Concept')),
  construction_duration TEXT DEFAULT '14 Months',
  hero_image TEXT NOT NULL,
  thumbnail_image TEXT NOT NULL,
  overview TEXT,
  design_concept TEXT,
  architecture_details JSONB NOT NULL DEFAULT '[]'::jsonb,
  materials_used JSONB NOT NULL DEFAULT '[]'::jsonb,
  living_experience TEXT,
  stories JSONB NOT NULL DEFAULT '[]'::jsonb,
  stats JSONB NOT NULL DEFAULT '[]'::jsonb,
  seo_title TEXT,
  seo_description TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_published ON public.projects(is_published);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON public.projects(is_featured);
CREATE INDEX IF NOT EXISTS idx_projects_order ON public.projects(sort_order);

CREATE TABLE IF NOT EXISTS public.project_gallery (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  category TEXT DEFAULT 'Exterior',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_gallery_project ON public.project_gallery(project_id, sort_order);

-- ----------------------------------------------------------------------------
-- 3. TEAM MEMBERS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.team_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  designation TEXT NOT NULL,
  discipline TEXT NOT NULL DEFAULT 'Architecture',
  experience TEXT NOT NULL DEFAULT '10+ Years',
  location TEXT NOT NULL DEFAULT 'Perinthalmanna',
  profile_photograph TEXT NOT NULL,
  short_bio TEXT NOT NULL,
  full_biography TEXT,
  email TEXT,
  linkedin_url TEXT,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_team_members_active_order ON public.team_members(is_active, display_order);

-- ----------------------------------------------------------------------------
-- 4. SERVICES
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  number TEXT NOT NULL DEFAULT '01',
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  service_image TEXT NOT NULL,
  icon TEXT DEFAULT 'Compass',
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  deliverables JSONB NOT NULL DEFAULT '[]'::jsonb,
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_services_published_order ON public.services(is_published, display_order);

-- ----------------------------------------------------------------------------
-- 5. TESTIMONIALS
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  role_or_designation TEXT,
  customer_photograph TEXT,
  project_image TEXT,
  project_name TEXT NOT NULL,
  location TEXT NOT NULL,
  year TEXT DEFAULT '2024',
  testimonial_content TEXT NOT NULL,
  full_review TEXT,
  rating INTEGER NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  display_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_testimonials_published_order ON public.testimonials(is_published, display_order);

-- ----------------------------------------------------------------------------
-- 6. CUSTOMER ENQUIRIES & INTERNAL NOTES
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  email TEXT NOT NULL,
  project_location TEXT NOT NULL,
  project_type TEXT NOT NULL,
  estimated_budget TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'follow_up', 'converted', 'closed')),
  source TEXT DEFAULT 'website_contact',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries(status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created ON public.enquiries(created_at DESC);

CREATE TABLE IF NOT EXISTS public.enquiry_notes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  enquiry_id UUID NOT NULL REFERENCES public.enquiries(id) ON DELETE CASCADE,
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  author_name TEXT NOT NULL DEFAULT 'Admin',
  note TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiry_notes_enquiry ON public.enquiry_notes(enquiry_id, created_at DESC);

-- ----------------------------------------------------------------------------
-- 7. HOMEPAGE CONTENT, STATISTICS, WEBSITE SETTINGS & PAGE SEO
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.homepage_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  section_key TEXT UNIQUE NOT NULL,
  section_name TEXT NOT NULL,
  is_visible BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.website_statistics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT UNIQUE NOT NULL,
  value TEXT NOT NULL,
  label TEXT NOT NULL,
  note TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.website_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT UNIQUE NOT NULL DEFAULT 'global',
  company_name TEXT NOT NULL DEFAULT 'ABODE BUILDERS',
  legal_name TEXT NOT NULL DEFAULT 'Abode Builders & Architectural Spaces Pvt. Ltd.',
  tagline TEXT NOT NULL DEFAULT 'Design • Build • Inspire',
  statement TEXT NOT NULL DEFAULT 'Modern Homes. Earthy Feels.',
  description TEXT NOT NULL DEFAULT 'Abode Builders is a premier architectural design and construction studio crafting modern homes with tactile natural materials.',
  logo_url TEXT DEFAULT '/logo-dark.png',
  favicon_url TEXT DEFAULT '/favicon.ico',
  phone TEXT NOT NULL DEFAULT '+91 79077 77369',
  secondary_phone TEXT DEFAULT '+91 96450 08856',
  whatsapp TEXT NOT NULL DEFAULT '917907777369',
  whatsapp_message TEXT DEFAULT 'Hello Abode Builders! I would like to consult about designing and building my dream home.',
  email TEXT NOT NULL DEFAULT 'hello@abodebuilders.com',
  office_address TEXT NOT NULL DEFAULT '3rd Floor, Bypass Road, opposite Bismi Hypermarket, Perinthalmanna, Angadipuram, Kerala 679322',
  google_maps_url TEXT DEFAULT 'https://www.google.com/maps/search/?api=1&query=Abode+Developers+Bypass+Road+opposite+Bismi+Hypermarket+Perinthalmanna+Angadipuram+Kerala+679322',
  google_maps_embed TEXT DEFAULT 'https://maps.google.com/maps?q=Abode+Developers+Bypass+Road+opposite+Bismi+Hypermarket+Perinthalmanna+Angadipuram+Kerala+679322&t=&z=15&ie=UTF8&iwloc=&output=embed',
  instagram_url TEXT DEFAULT 'https://instagram.com/abodebuilders',
  facebook_url TEXT DEFAULT 'https://facebook.com/abodebuilders',
  linkedin_url TEXT DEFAULT 'https://linkedin.com/company/abodebuilders',
  youtube_url TEXT DEFAULT 'https://youtube.com/@abodebuilders',
  footer_description TEXT DEFAULT 'Crafting tactile, modern residences that harmonize contemporary architectural precision with the organic serenity of earth, timber, and tropical nature.',
  copyright_text TEXT DEFAULT '© 2026 Abode Builders. All Rights Reserved.',
  footer_nav JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.page_seo (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  page_key TEXT UNIQUE NOT NULL,
  page_label TEXT NOT NULL,
  seo_title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  og_image TEXT,
  canonical_url TEXT,
  robots_index BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 8. MEDIA ASSETS (CENTRALIZED MEDIA LIBRARY)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.media_assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  file_name TEXT NOT NULL,
  file_url TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  bucket TEXT NOT NULL DEFAULT 'abode-media',
  category TEXT NOT NULL DEFAULT 'general',
  mime_type TEXT NOT NULL,
  file_size INTEGER NOT NULL DEFAULT 0,
  alt_text TEXT,
  caption TEXT,
  uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_media_assets_category ON public.media_assets(category);

-- ----------------------------------------------------------------------------
-- 9. UPDATED_AT TRIGGER FUNCTION
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
DECLARE
  t TEXT;
BEGIN
  FOR t IN SELECT unnest(ARRAY[
    'profiles', 'project_categories', 'projects', 'project_gallery',
    'team_members', 'services', 'testimonials', 'enquiries',
    'homepage_content', 'website_statistics', 'website_settings', 'page_seo'
  ]) LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS set_updated_at_%I ON public.%I;', t, t);
    EXECUTE format('CREATE TRIGGER set_updated_at_%I BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();', t, t);
  END LOOP;
END;
$$;

-- ----------------------------------------------------------------------------
-- 10. ROW LEVEL SECURITY (RLS) & ROLE HELPERS
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
      AND is_active = TRUE
      AND role IN ('super_admin', 'editor')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
      AND is_active = TRUE
      AND role = 'super_admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Enable RLS on all tables
ALTER TABLE public.admin_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiry_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_statistics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_seo ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;

-- Admin Roles & Profiles
CREATE POLICY "Admins can view roles" ON public.admin_roles FOR SELECT USING (public.is_admin());
CREATE POLICY "Admins can view own profile or super_admin all" ON public.profiles FOR SELECT USING (id = auth.uid() OR public.is_super_admin());
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (id = auth.uid()) WITH CHECK (id = auth.uid());
CREATE POLICY "Super admins manage profiles" ON public.profiles FOR ALL USING (public.is_super_admin());

-- Public Read (Published Only) + Admin Full Management
CREATE POLICY "Public read active categories" ON public.project_categories FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Admins manage categories" ON public.project_categories FOR ALL USING (public.is_admin());

CREATE POLICY "Public read published projects" ON public.projects FOR SELECT USING (is_published = TRUE OR public.is_admin());
CREATE POLICY "Admins manage projects" ON public.projects FOR ALL USING (public.is_admin());

CREATE POLICY "Public read gallery of published projects" ON public.project_gallery FOR SELECT USING (
  public.is_admin() OR EXISTS (SELECT 1 FROM public.projects p WHERE p.id = project_id AND p.is_published = TRUE)
);
CREATE POLICY "Admins manage project gallery" ON public.project_gallery FOR ALL USING (public.is_admin());

CREATE POLICY "Public read active team" ON public.team_members FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Admins manage team" ON public.team_members FOR ALL USING (public.is_admin());

CREATE POLICY "Public read published services" ON public.services FOR SELECT USING (is_published = TRUE OR public.is_admin());
CREATE POLICY "Admins manage services" ON public.services FOR ALL USING (public.is_admin());

CREATE POLICY "Public read published testimonials" ON public.testimonials FOR SELECT USING (is_published = TRUE OR public.is_admin());
CREATE POLICY "Admins manage testimonials" ON public.testimonials FOR ALL USING (public.is_admin());

-- Enquiries: Public can INSERT only; only authenticated Admins can SELECT/UPDATE/DELETE
CREATE POLICY "Public submit enquiries" ON public.enquiries FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Admins manage enquiries" ON public.enquiries FOR SELECT USING (public.is_admin());
CREATE POLICY "Admins update enquiries" ON public.enquiries FOR UPDATE USING (public.is_admin());
CREATE POLICY "Admins delete enquiries" ON public.enquiries FOR DELETE USING (public.is_admin());

CREATE POLICY "Admins manage enquiry notes" ON public.enquiry_notes FOR ALL USING (public.is_admin());

-- Homepage Content, Statistics, Settings, Page SEO
CREATE POLICY "Public read homepage content" ON public.homepage_content FOR SELECT USING (TRUE);
CREATE POLICY "Admins manage homepage content" ON public.homepage_content FOR ALL USING (public.is_admin());

CREATE POLICY "Public read statistics" ON public.website_statistics FOR SELECT USING (is_active = TRUE OR public.is_admin());
CREATE POLICY "Admins manage statistics" ON public.website_statistics FOR ALL USING (public.is_admin());

CREATE POLICY "Public read settings" ON public.website_settings FOR SELECT USING (TRUE);
CREATE POLICY "Super admins manage settings" ON public.website_settings FOR ALL USING (public.is_super_admin() OR public.is_admin());

CREATE POLICY "Public read page seo" ON public.page_seo FOR SELECT USING (TRUE);
CREATE POLICY "Admins manage page seo" ON public.page_seo FOR ALL USING (public.is_admin());

CREATE POLICY "Admins manage media assets" ON public.media_assets FOR ALL USING (public.is_admin());

-- Explicit PostgreSQL role grants (RLS policies still enforce row-level access)
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO authenticated, service_role;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT INSERT ON public.enquiries TO anon;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;

-- ----------------------------------------------------------------------------
-- 11. SUPABASE STORAGE BUCKET & POLICIES
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'abode-media',
  'abode-media',
  TRUE,
  10485760,
  ARRAY['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public read abode-media" ON storage.objects FOR SELECT USING (bucket_id = 'abode-media');
CREATE POLICY "Admins upload abode-media" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'abode-media' AND public.is_admin());
CREATE POLICY "Admins update abode-media" ON storage.objects FOR UPDATE USING (bucket_id = 'abode-media' AND public.is_admin());
CREATE POLICY "Admins delete abode-media" ON storage.objects FOR DELETE USING (bucket_id = 'abode-media' AND public.is_admin());

-- ----------------------------------------------------------------------------
-- 12. INITIAL SEED DATA
-- ----------------------------------------------------------------------------
INSERT INTO public.admin_roles (role_key, label, description, permissions) VALUES
  ('super_admin', 'Super Admin', 'Full access to all CMS modules, users, roles, and website settings.', '{"all": true}'::jsonb),
  ('editor', 'Editor', 'Manage projects, galleries, team, services, testimonials, and customer enquiries.', '{"projects": true, "team": true, "services": true, "testimonials": true, "enquiries": true, "media": true}'::jsonb)
ON CONFLICT (role_key) DO NOTHING;

INSERT INTO public.project_categories (name, slug, description, sort_order) VALUES
  ('Residential', 'residential', 'Bespoke private homes and courtyard residences', 1),
  ('Luxury Villas', 'luxury-villas', 'Hillside retreats and signature luxury villas', 2),
  ('Contemporary Homes', 'contemporary-homes', 'Modernist geometric homes with earthy warmth', 3),
  ('Interior Projects', 'interior-projects', 'Warm minimalist architectural interiors', 4),
  ('Commercial Projects', 'commercial-projects', 'Boutique studios and commercial spaces', 5),
  ('Renovation', 'renovation', 'Architectural transformation and remodeling', 6)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.website_statistics (key, value, label, note, sort_order) VALUES
  ('homes_built', '100+', 'Homes Built', 'Across South India', 1),
  ('years_experience', '12+', 'Years Experience', 'Architectural mastery', 2),
  ('client_satisfaction', '98%', 'Client Satisfaction', 'Direct homeowner ratings', 3),
  ('ongoing_projects', '5+', 'Ongoing Projects', 'Under active construction', 4)
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.website_settings (key) VALUES ('global') ON CONFLICT (key) DO NOTHING;

INSERT INTO public.homepage_content (section_key, section_name, is_visible, sort_order, content) VALUES
  ('hero', 'Hero Section', TRUE, 1, '{"eyebrow":"Design • Build • Inspire","headline":"Modern Homes","highlightedHeadline":"Earthy Feels","subHeadline":"Designed For Life","description":"From the first architectural concept to the final detail, we design and build homes that feel intentional, earthy, and effortlessly timeless.","primaryCtaText":"Start a project","primaryCtaLink":"/#contact","secondaryCtaText":"Explore Projects","secondaryCtaLink":"/projects","primaryImage":"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop","secondaryImage":"https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1400&auto=format&fit=crop"}'::jsonb),
  ('about', 'About Section', TRUE, 2, '{"eyebrow":"ABOUT ABODE","headline":"More Than Construction. We Create Spaces for Life.","description":"At Abode Builders, we design and build homes that reflect your lifestyle, values, and connection to nature. Every space is thoughtfully planned, every detail carefully crafted, and every home built to feel uniquely yours."}'::jsonb),
  ('philosophy', 'Philosophy Section', TRUE, 3, '{"eyebrow":"OUR PHILOSOPHY","headline":"We Believe Good Design Should Feel Natural."}'::jsonb),
  ('featured_projects', 'Featured Projects', TRUE, 4, '{"eyebrow":"PORTFOLIO","headline":"Spaces That Tell a Story.","description":"Explore thoughtfully designed homes where architecture, materials, and nature come together."}'::jsonb),
  ('services', 'Services Section', TRUE, 5, '{"eyebrow":"EXPERTISE & SERVICES","headline":"From Vision to Reality."}'::jsonb),
  ('process', 'Our Process', TRUE, 6, '{"eyebrow":"METHODOLOGY","headline":"From First Sketch to Handover."}'::jsonb),
  ('team', 'Studio Team', TRUE, 7, '{"eyebrow":"OUR STUDIO TEAM","headline":"Minds Behind Every Space."}'::jsonb),
  ('testimonials', 'Testimonials', TRUE, 8, '{"eyebrow":"HOMEOWNER STORIES","headline":"Words From Our Homeowners."}'::jsonb),
  ('cta', 'Final CTA Banner', TRUE, 9, '{"headline":"Your Dream Home Starts With a Conversation.","description":"Have a vision for your home? Let us create something meaningful together."}'::jsonb)
ON CONFLICT (section_key) DO NOTHING;

INSERT INTO public.page_seo (page_key, page_label, seo_title, meta_description, robots_index) VALUES
  ('home', 'Homepage', 'Abode Builders | Design • Build • Inspire', 'Abode Builders creates thoughtfully designed modern homes that blend contemporary architecture, quality craftsmanship, and the warmth of nature.', TRUE),
  ('about', 'About Section', 'About Abode Builders | Architecture & Construction', 'Learn about Abode Builders — crafting modern homes with earthy warmth across Kerala and South India.', TRUE),
  ('projects', 'Projects Portfolio', 'Projects | Abode Builders Portfolio', 'Explore our curated collection of modern residential homes, luxury villas, and tactile interior architecture.', TRUE),
  ('services', 'Services', 'Architectural & Construction Services | Abode Builders', 'End-to-end architecture, residential construction, interior design, and turnkey project management.', TRUE),
  ('contact', 'Contact', 'Contact Abode Builders | Perinthalmanna, Kerala', 'Get in touch with Abode Builders in Perinthalmanna for custom home design and construction consultations.', TRUE)
ON CONFLICT (page_key) DO NOTHING;
