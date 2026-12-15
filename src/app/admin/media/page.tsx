import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import AdminShell from "@/components/admin/AdminShell";
import MediaManager from "@/components/admin/MediaManager";

export default async function AdminMediaPage() {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) redirect("/admin/login");

  return (
    <AdminShell profile={session.profile} title="Media Library" breadcrumb="Supabase Storage">
      <MediaManager />
    </AdminShell>
  );
}
