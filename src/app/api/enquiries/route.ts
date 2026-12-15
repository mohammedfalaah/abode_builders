import { NextRequest, NextResponse } from "next/server";
import { publicEnquirySchema } from "@/lib/validation/schemas";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = publicEnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json(
        {
          success: true,
          mode: "local_fallback",
          message: "Enquiry received (configure Supabase to persist to database).",
        },
        { status: 201 }
      );
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Database connection unavailable" },
        { status: 503 }
      );
    }

    const { data, error } = await supabase
      .from("enquiries")
      .insert({
        customer_name: parsed.data.customer_name,
        phone_number: parsed.data.phone_number,
        email: parsed.data.email,
        project_location: parsed.data.project_location,
        project_type: parsed.data.project_type,
        estimated_budget: parsed.data.estimated_budget || null,
        message: parsed.data.message,
        source: parsed.data.source || "website_contact",
        status: "new",
      })
      .select("id")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, id: data?.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
