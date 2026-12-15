-- Performance composite indexes for frequent Admin CMS queries
CREATE INDEX IF NOT EXISTS idx_projects_pub_order_created
  ON public.projects(is_published, sort_order, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_projects_cat_pub
  ON public.projects(category_name, is_published);

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created
  ON public.enquiries(status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_media_cat_created
  ON public.media_assets(category, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_profiles_active_role
  ON public.profiles(id, is_active, role);
