import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import AdminShell from "@/components/admin/AdminShell";
import GalleryManager from "@/components/admin/GalleryManager";

export default async function AdminGalleryPage() {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) redirect("/admin/login");

  return (
    <AdminShell profile={session.profile} title="Gallery" breadcrumb="Project Photography">
      <GalleryManager />
    </AdminShell>
  );
}
