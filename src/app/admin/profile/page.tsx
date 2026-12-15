import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import AdminShell from "@/components/admin/AdminShell";
import ProfileManager from "@/components/admin/ProfileManager";

export default async function AdminProfilePage() {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) redirect("/admin/login");

  return (
    <AdminShell profile={session.profile} title="Admin Profile" breadcrumb="Account & Security">
      <ProfileManager profile={session.profile} />
    </AdminShell>
  );
}
