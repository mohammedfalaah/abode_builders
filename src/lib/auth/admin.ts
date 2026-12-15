import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/server";

export type AdminRole = "super_admin" | "editor";

export interface AdminProfile {
  id: string;
  email: string;
  full_name: string;
  role: AdminRole;
  avatar_url: string | null;
  phone: string | null;
  is_active: boolean;
}

export interface AdminSessionResult {
  authenticated: boolean;
  configured: boolean;
  profile: AdminProfile | null;
  error?: string;
}

export async function getAdminSession(): Promise<AdminSessionResult> {
  if (!isSupabaseConfigured()) {
    return {
      authenticated: false,
      configured: false,
      profile: null,
      error: "Supabase environment variables are not configured.",
    };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { authenticated: false, configured: false, profile: null };
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { authenticated: false, configured: true, profile: null };
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, email, full_name, role, avatar_url, phone, is_active")
    .eq("id", user.id)
    .single();

  if (profileError || !profile || !profile.is_active) {
    return {
      authenticated: false,
      configured: true,
      profile: null,
      error: "Account is not authorized as an active administrator.",
    };
  }

  if (profile.role !== "super_admin" && profile.role !== "editor") {
    return {
      authenticated: false,
      configured: true,
      profile: null,
      error: "Insufficient role permissions.",
    };
  }

  return {
    authenticated: true,
    configured: true,
    profile: profile as AdminProfile,
  };
}

export async function requireAdmin(requiredRole?: AdminRole) {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) {
    return {
      authorized: false as const,
      status: 401,
      error: session.error || "Unauthorized",
      profile: null,
    };
  }

  if (requiredRole === "super_admin" && session.profile.role !== "super_admin") {
    return {
      authorized: false as const,
      status: 403,
      error: "Forbidden: Super Admin access required.",
      profile: session.profile,
    };
  }

  return {
    authorized: true as const,
    status: 200,
    profile: session.profile,
  };
}
