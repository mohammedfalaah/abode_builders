import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth/admin";
import ProfileManager from "@/components/admin/ProfileManager";

export default async function AdminProfilePage() {
  const session = await getAdminSession();
  if (!session.profile) redirect("/admin/login?error=unauthorized");
  return <ProfileManager profile={session.profile} />;
}
