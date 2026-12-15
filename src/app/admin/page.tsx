import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import AdminShell from "@/components/admin/AdminShell";
import DashboardClient from "@/components/admin/DashboardClient";

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) {
    redirect("/admin/login?error=unauthorized");
  }

  return (
    <AdminShell profile={session.profile} title="Dashboard" breadcrumb="Overview">
      <DashboardClient />
    </AdminShell>
  );
}
