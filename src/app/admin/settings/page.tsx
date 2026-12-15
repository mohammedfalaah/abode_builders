import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import AdminShell from "@/components/admin/AdminShell";
import SettingsManager from "@/components/admin/SettingsManager";

export default async function AdminSettingsPage() {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) redirect("/admin/login");

  return (
    <AdminShell profile={session.profile} title="Website Settings" breadcrumb="Global Config">
      <SettingsManager isSuperAdmin={session.profile.role === "super_admin"} />
    </AdminShell>
  );
}
