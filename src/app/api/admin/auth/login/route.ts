import { NextRequest, NextResponse } from "next/server";
import { createClient as createSupabaseJsClient } from "@supabase/supabase-js";
import { loginSchema } from "@/lib/validation/schemas";
import {
  createServerSupabaseClient,
  createAdminSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured in .env.local." },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid email and password." },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Unable to initialize Supabase server client." },
        { status: 500 }
      );
    }

    const { data: authData, error: authError } =
      await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });

    if (authError || !authData.user || !authData.session) {
      return NextResponse.json(
        { error: authError?.message || "Invalid email or password." },
        { status: 401 }
      );
    }

    // Query profiles using service role (if set) or an explicit Bearer token client
    // so Next.js request cookie caching never causes auth.uid() to be null right after login.
    const adminClient = createAdminSupabaseClient();
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const publishableKey =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    const profileClient =
      adminClient ||
      createSupabaseJsClient(url, publishableKey, {
        global: {
          headers: {
            Authorization: `Bearer ${authData.session.access_token}`,
          },
        },
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      });

    const { data: profile, error: profileError } = await profileClient
      .from("profiles")
      .select("id, email, full_name, role, is_active")
      .eq("id", authData.user.id)
      .single();

    if (profileError || !profile) {
      await supabase.auth.signOut();
      const message =
        !profileError || profileError.code === "PGRST116"
          ? `Account verified (UID: ${authData.user.id}), but no row exists in public.profiles. Run the INSERT INTO public.profiles SQL in Supabase SQL Editor.`
          : `Profile lookup failed: ${profileError.message}`;
      return NextResponse.json({ error: message }, { status: 403 });
    }

    if (!profile.is_active || !["super_admin", "editor"].includes(profile.role)) {
      await supabase.auth.signOut();
      return NextResponse.json(
        { error: "Your account is not authorized for admin access." },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      profile,
    });
  } catch {
    return NextResponse.json({ error: "Sign in failed." }, { status: 400 });
  }
}
