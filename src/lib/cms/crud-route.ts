import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { z } from "zod";
import { requireAdmin, AdminRole } from "@/lib/auth/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export function createCollectionHandlers(options: {
  table: string;
  orderBy: string;
  schema: z.ZodTypeAny;
  requiredRole?: AdminRole;
  revalidatePaths?: string[];
}) {
  const GET = async () => {
    const auth = await requireAdmin(options.requiredRole);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
    }

    const { data, error } = await supabase
      .from(options.table)
      .select("*")
      .order(options.orderBy, { ascending: true });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ items: data || [] });
  };

  const POST = async (request: NextRequest) => {
    const auth = await requireAdmin(options.requiredRole);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
    }

    try {
      const body = await request.json();
      const parsed = options.schema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
          { status: 400 }
        );
      }

      const { data, error } = await supabase
        .from(options.table)
        .insert(parsed.data as Record<string, unknown>)
        .select("*")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      revalidateTag("cms-content", "max");
      (options.revalidatePaths || ["/"]).forEach((p) => revalidatePath(p));
      return NextResponse.json({ item: data }, { status: 201 });
    } catch {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }
  };

  return { GET, POST };
}

export function createItemHandlers(options: {
  table: string;
  requiredRole?: AdminRole;
  revalidatePaths?: string[];
}) {
  const PATCH = async (
    request: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) => {
    const auth = await requireAdmin(options.requiredRole);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }
    const { id } = await context.params;
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
    }

    try {
      const body = await request.json();
      const { data, error } = await supabase
        .from(options.table)
        .update(body)
        .eq("id", id)
        .select("*")
        .single();

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      revalidateTag("cms-content", "max");
      revalidateTag("cms-content", "max");
      (options.revalidatePaths || ["/"]).forEach((p) => revalidatePath(p));
      return NextResponse.json({ item: data });
    } catch {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }
  };

  const DELETE = async (
    _request: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) => {
    const auth = await requireAdmin(options.requiredRole);
    if (!auth.authorized) {
      return NextResponse.json({ error: auth.error }, { status: auth.status });
    }
    const { id } = await context.params;
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
    }

    const { error } = await supabase.from(options.table).delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidateTag("cms-content", "max");
    (options.revalidatePaths || ["/"]).forEach((p) => revalidatePath(p));
    return NextResponse.json({ success: true });
  };

  return { PATCH, DELETE };
}
