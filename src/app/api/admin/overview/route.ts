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
    contactedRes,
    followUpRes,
    convertedRes,
    closedRes,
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
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "contacted"),
    supabase
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "follow_up"),
    supabase
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "converted"),
    supabase
      .from("enquiries")
      .select("id", { count: "exact", head: true })
      .eq("status", "closed"),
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
      .select("id, title, slug, category_name, location, completion_year, is_published, is_featured")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  return NextResponse.json({
    stats: {
      totalProjects: projectsRes.count ?? 0,
      publishedProjects: publishedProjectsRes.count ?? 0,
      teamMembers: teamRes.count ?? 0,
      totalEnquiries: enquiriesRes.count ?? 0,
      newEnquiries: newEnquiriesRes.count ?? 0,
      publishedTestimonials: testimonialsRes.count ?? 0,
    },
    statusCounts: {
      new: newEnquiriesRes.count ?? 0,
      contacted: contactedRes.count ?? 0,
      follow_up: followUpRes.count ?? 0,
      converted: convertedRes.count ?? 0,
      closed: closedRes.count ?? 0,
    },
    recentEnquiries: recentEnquiriesRes.data || [],
    recentProjects: recentProjectsRes.data || [],
  });
}
