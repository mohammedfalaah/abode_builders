import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import AdminShell from "@/components/admin/AdminShell";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) {
    redirect("/admin/login?error=unauthorized");
  }

  return <AdminShell profile={session.profile}>{children}</AdminShell>;
}
