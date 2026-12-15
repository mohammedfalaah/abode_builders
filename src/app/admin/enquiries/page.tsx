import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import AdminShell from "@/components/admin/AdminShell";
import EnquiriesManager from "@/components/admin/EnquiriesManager";

export default async function AdminEnquiriesPage() {
  const session = await getAdminSession();
  if (!session.authenticated || !session.profile) redirect("/admin/login");

  return (
    <AdminShell profile={session.profile} title="Customer Enquiries" breadcrumb="Leads & Follow-ups">
      <EnquiriesManager />
    </AdminShell>
  );
}
