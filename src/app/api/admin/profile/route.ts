import { NextRequest, NextResponse } from "next/server";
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

  let admins: unknown[] = [];
  if (auth.profile.role === "super_admin") {
    const { data } = await supabase
      .from("profiles")
      .select("id, email, full_name, role, is_active, created_at")
      .order("created_at", { ascending: true });
    admins = data || [];
  }

  return NextResponse.json({ profile: auth.profile, admins });
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const body = await request.json();

  // Super admin updating another user's role or active status
  if (body.targetUserId && auth.profile.role === "super_admin") {
    const { data, error } = await supabase
      .from("profiles")
      .update({
        role: body.role,
        is_active: body.is_active,
      })
      .eq("id", body.targetUserId)
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ updated: data });
  }

  // Admin updating own profile name/phone
  const { data, error } = await supabase
    .from("profiles")
    .update({
      full_name: body.full_name ?? auth.profile.full_name,
      phone: body.phone ?? auth.profile.phone,
    })
    .eq("id", auth.profile.id)
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ profile: data });
}
