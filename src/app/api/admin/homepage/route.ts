import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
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

  const [sectionsRes, statsRes] = await Promise.all([
    supabase.from("homepage_content").select("*").order("sort_order", { ascending: true }),
    supabase.from("website_statistics").select("*").order("sort_order", { ascending: true }),
  ]);

  return NextResponse.json({
    sections: sectionsRes.data || [],
    statistics: statsRes.data || [],
  });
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

  if (body.type === "statistic" && body.id) {
    const { data, error } = await supabase
      .from("website_statistics")
      .update({
        value: body.value,
        label: body.label,
        note: body.note,
        sort_order: body.sort_order,
        is_active: body.is_active,
      })
      .eq("id", body.id)
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    revalidateTag("cms-content", "max");
    revalidatePath("/");
    return NextResponse.json({ statistic: data });
  }

  if (body.section_key) {
    const { data, error } = await supabase
      .from("homepage_content")
      .update({
        is_visible: body.is_visible,
        sort_order: body.sort_order,
        content: body.content,
      })
      .eq("section_key", body.section_key)
      .select("*")
      .single();

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    revalidateTag("cms-content", "max");
    revalidatePath("/");
    return NextResponse.json({ section: data });
  }

  return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
}
