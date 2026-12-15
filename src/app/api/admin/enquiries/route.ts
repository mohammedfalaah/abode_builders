import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/admin";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase not configured" }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "";
  const search = searchParams.get("search") || "";
  const dateFrom = searchParams.get("dateFrom") || "";
  const dateTo = searchParams.get("dateTo") || "";
  const format = searchParams.get("format") || "";

  let query = supabase
    .from("enquiries")
    .select("*, enquiry_notes(id, author_name, note, created_at)")
    .order("created_at", { ascending: false });

  if (status && status !== "all") {
    query = query.eq("status", status);
  }
  if (search) {
    query = query.or(
      `customer_name.ilike.%${search}%,phone_number.ilike.%${search}%,email.ilike.%${search}%,project_location.ilike.%${search}%`
    );
  }
  if (dateFrom) {
    query = query.gte("created_at", `${dateFrom}T00:00:00.000Z`);
  }
  if (dateTo) {
    query = query.lte("created_at", `${dateTo}T23:59:59.999Z`);
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (format === "csv") {
    const rows = data || [];
    const headers = [
      "ID",
      "Customer Name",
      "Phone Number",
      "Email",
      "Location",
      "Project Type",
      "Estimated Budget",
      "Status",
      "Message",
      "Created At",
    ];
    const escape = (v: unknown) =>
      `"${String(v ?? "").replace(/"/g, '""').replace(/\n/g, " ")}"`;
    const csvLines = [
      headers.join(","),
      ...rows.map((r) =>
        [
          r.id,
          r.customer_name,
          r.phone_number,
          r.email,
          r.project_location,
          r.project_type,
          r.estimated_budget,
          r.status,
          r.message,
          r.created_at,
        ]
          .map(escape)
          .join(",")
      ),
    ];

    return new NextResponse(csvLines.join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="abode-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  return NextResponse.json({ enquiries: data || [] });
}
