import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import AdminShell from "@/components/admin/AdminShell";
import HomepageManager from "@/components/admin/HomepageManager";

export default async function AdminHomepagePage() {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) redirect("/admin/login");

  return (
    <AdminShell profile={session.profile} title="Homepage Content" breadcrumb="Sections & Statistics">
      <HomepageManager />
    </AdminShell>
  );
}
