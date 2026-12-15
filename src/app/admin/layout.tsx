import React from "react";
import { ToastProvider } from "@/components/admin/ToastContext";

export const metadata = {
  title: "Abode Builders CMS | Admin Panel",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ToastProvider>{children}</ToastProvider>;
}
