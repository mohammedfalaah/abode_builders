import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const [
    projectsRes,
    publishedProjectsRes,
    teamRes,
    enquiriesRes,
    newEnquiriesRes,
    testimonialsRes,
    recentEnquiriesRes,
    recentProjectsRes,
  ] = await Promise.all([
    supabase.from("projects").select("id", { count: "exact", head: true }),
    supabase
      .from("projects")
      .select("id", { count: "exact", head: true })
      .eq("is_published", true),
    supabase
      .from("team_members")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true),
    supabase.from("enquiries").select("id", { count: "exact", head: true }),
    supabase
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "new"),
    supabase
      .from("testimonials")
      .select("id", { count: "exact", head: true })
      .eq("is_published", true),
    supabase
      .from("enquiries")
      .select("id, customer_name, phone_number, project_location, project_type, status, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
    supabase
      .from("projects")
      .select("id, title, slug, category_name, location, completion_year, is_published, is_featured, thumbnail_image, created_at")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  // Enquiry status breakdown
  const { data: allEnquiryStatuses } = await supabase
    .from("enquiries")
    .select("status");

  const statusCounts = {
    new: 0,
    contacted: 0,
    follow_up: 0,
    converted: 0,
    closed: 0,
  };
  (allEnquiryStatuses || []).forEach((item) => {
    if (item.status in statusCounts) {
      statusCounts[item.status as keyof typeof statusCounts] += 1;
    }
  });

  return NextResponse.json({
    stats: {
      totalProjects: projectsRes.count ?? 0,
      publishedProjects: publishedProjectsRes.count ?? 0,
      teamMembers: teamRes.count ?? 0,
      totalEnquiries: enquiriesRes.count ?? 0,
      newEnquiries: newEnquiriesRes.count ?? 0,
      publishedTestimonials: testimonialsRes.count ?? 0,
    },
    statusCounts,
    recentEnquiries: recentEnquiriesRes.data || [],
    recentProjects: recentProjectsRes.data || [],
  });
}
