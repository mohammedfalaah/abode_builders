import React from "react";
import { getAdminSession } from "@/lib/auth/admin";
import SettingsManager from "@/components/admin/SettingsManager";

export default async function AdminSettingsPage() {
  const session = await getAdminSession();
  return <SettingsManager isSuperAdmin={session.profile?.role === "super_admin"} />;
}
