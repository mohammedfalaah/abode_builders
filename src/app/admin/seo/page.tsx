import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import AdminShell from "@/components/admin/AdminShell";
import SeoManager from "@/components/admin/SeoManager";

export default async function AdminSeoPage() {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) redirect("/admin/login");

  return (
    <AdminShell profile={session.profile} title="Pages & SEO" breadcrumb="Metadata & Sitemap">
      <SeoManager />
    </AdminShell>
  );
}
