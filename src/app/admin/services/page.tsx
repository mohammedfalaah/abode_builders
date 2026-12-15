import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import AdminShell from "@/components/admin/AdminShell";
import ServicesManager from "@/components/admin/ServicesManager";

export default async function AdminServicesPage() {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) redirect("/admin/login");

  return (
    <AdminShell profile={session.profile} title="Services" breadcrumb="Services Management">
      <ServicesManager />
    </AdminShell>
  );
}
