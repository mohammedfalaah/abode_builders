import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import AdminShell from "@/components/admin/AdminShell";
import TestimonialsManager from "@/components/admin/TestimonialsManager";

export default async function AdminTestimonialsPage() {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) redirect("/admin/login");

  return (
    <AdminShell profile={session.profile} title="Testimonials" breadcrumb="Client Reviews">
      <TestimonialsManager />
    </AdminShell>
  );
}
