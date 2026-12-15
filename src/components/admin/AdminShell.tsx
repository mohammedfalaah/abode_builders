"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  Briefcase,
  MessageSquareQuote,
  Images,
  Inbox,
  Home,
  Globe,
  FolderOpen,
  Settings,
  UserCircle,
  KeyRound,
  LogOut,
  Menu,
  X,
  Search,
  Bell,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { createClient, isSupabaseConfiguredClient } from "@/lib/supabase/client";
import { AdminProfile } from "@/lib/auth/admin";
import { useToast } from "./ToastContext";

const ADMIN_NAV = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard, title: "Dashboard", breadcrumb: "Overview" },
  { name: "Projects", href: "/admin/projects", icon: Building2, title: "Projects", breadcrumb: "Projects & Categories" },
  { name: "Team Members", href: "/admin/team", icon: Users, title: "Team Members", breadcrumb: "Studio Team" },
  { name: "Services", href: "/admin/services", icon: Briefcase, title: "Services", breadcrumb: "Services Management" },
  { name: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote, title: "Testimonials", breadcrumb: "Client Reviews" },
  { name: "Gallery", href: "/admin/gallery", icon: Images, title: "Gallery", breadcrumb: "Project Photography" },
  { name: "Customer Enquiries", href: "/admin/enquiries", icon: Inbox, title: "Customer Enquiries", breadcrumb: "Leads & Follow-ups" },
  { name: "Homepage Content", href: "/admin/homepage", icon: Home, title: "Homepage Content", breadcrumb: "Sections & Statistics" },
  { name: "Pages & SEO", href: "/admin/seo", icon: Globe, title: "Pages & SEO", breadcrumb: "Metadata & Sitemap" },
  { name: "Media Library", href: "/admin/media", icon: FolderOpen, title: "Media Library", breadcrumb: "Supabase Storage" },
  { name: "Settings", href: "/admin/settings", icon: Settings, title: "Website Settings", breadcrumb: "Global Config" },
];

interface AdminShellProps {
  profile: AdminProfile;
  title?: string;
  breadcrumb?: string;
  children: React.ReactNode;
}

export default function AdminShell({
  profile,
  title: titleProp,
  breadcrumb: breadcrumbProp,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [newEnquiriesCount, setNewEnquiriesCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  const routeMeta = useMemo(() => {
    if (pathname.startsWith("/admin/profile")) {
      return { title: "Admin Profile", breadcrumb: "Account & Security" };
    }
    const found = ADMIN_NAV.find((item) =>
      item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)
    );
    return found
      ? { title: found.title, breadcrumb: found.breadcrumb }
      : { title: "Dashboard", breadcrumb: "Overview" };
  }, [pathname]);

  const title = titleProp || routeMeta.title;
  const breadcrumb = breadcrumbProp || routeMeta.breadcrumb;

  useEffect(() => {
    setSidebarOpen(false);
    setPendingPath(null);
  }, [pathname]);

  const fetchEnquiryCount = useCallback(() => {
    fetch("/api/admin/enquiries/count")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (typeof data?.newEnquiries === "number") {
          setNewEnquiriesCount(data.newEnquiries);
        }
      })
      .catch(() => {});
  }, []);

  // Fetch badge count once on mount + when enquiries are updated (NOT on every tab switch)
  useEffect(() => {
    fetchEnquiryCount();
    const onUpdated = () => fetchEnquiryCount();
    window.addEventListener("abode:enquiries-updated", onUpdated);
    return () => window.removeEventListener("abode:enquiries-updated", onUpdated);
  }, [fetchEnquiryCount]);

  const handleLogout = useCallback(async () => {
    try {
      if (isSupabaseConfiguredClient()) {
        const supabase = createClient();
        await supabase.auth.signOut();
      }
      toast("Signed out successfully", "info");
      window.location.href = "/admin/login";
    } catch {
      window.location.href = "/admin/login";
    }
  }, [toast]);

  const handleGlobalSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!searchTerm.trim()) return;
      router.push(`/admin/projects?search=${encodeURIComponent(searchTerm.trim())}`);
    },
    [router, searchTerm]
  );

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#252522] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#252522]/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Left Sidebar (Persistent across route transitions) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 bg-white border-r border-[#E8DDCC] flex flex-col justify-between transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Top Logo */}
        <div className="p-5 border-b border-[#E8DDCC] flex items-center justify-between">
          <Link href="/admin" prefetch={true} className="flex items-center gap-3">
            <div className="relative h-8 w-32">
              <Image
                src="/logo-dark.png"
                alt="ABODE BUILDERS"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#F8F6F1] border border-[#D8C3A5] text-[#8A7158] font-semibold">
              CMS
            </span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[#252522]/60 hover:bg-[#F8F6F1]"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-3.5 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const currentPath = pendingPath || pathname;
            const isActive =
              item.href === "/admin"
                ? currentPath === "/admin"
                : currentPath.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={true}
                onClick={() => {
                  if (pathname !== item.href) setPendingPath(item.href);
                }}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[#252522] text-[#F8F6F1] shadow-sm"
                    : "text-[#252522]/75 hover:bg-[#F8F6F1] hover:text-[#252522]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? "text-[#D8C3A5]" : "text-[#8A7158]"
                    }`}
                  />
                  <span>{item.name}</span>
                </span>
                {item.name === "Customer Enquiries" && newEnquiriesCount > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? "bg-[#8A7158] text-white"
                        : "bg-[#E8DDCC] text-[#252522]"
                    }`}
                  >
                    {newEnquiriesCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Account Actions */}
        <div className="p-3.5 border-t border-[#E8DDCC] space-y-1 bg-[#F8F6F1]/50">
          <Link
            href="/admin/profile"
            prefetch={true}
            className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-[#252522]/80 hover:bg-white transition-colors"
          >
            <UserCircle className="w-4 h-4 text-[#8A7158]" />
            <span>Admin Profile</span>
          </Link>
          <Link
            href="/admin/profile#password"
            prefetch={true}
            className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-[#252522]/80 hover:bg-white transition-colors"
          >
            <KeyRound className="w-4 h-4 text-[#8A7158]" />
            <span>Change Password</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-red-700 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#E8DDCC] px-4 sm:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-[#E8DDCC] bg-[#F8F6F1] text-[#252522]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] text-[#8A7158] font-medium">
                <span>Admin</span>
                <ChevronRight className="w-3 h-3" />
                <span className="truncate">{breadcrumb}</span>
              </div>
              <h1 className="text-lg sm:text-xl font-semibold text-[#252522] truncate">
                {title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <form onSubmit={handleGlobalSearch} className="hidden md:block relative">
              <Search className="w-3.5 h-3.5 text-[#8A7158] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search projects..."
                className="w-52 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] focus:border-[#8A7158] pl-9 pr-3 py-1.5 text-xs outline-none"
              />
            </form>

            <Link
              href="/admin/enquiries"
              prefetch={true}
              className="relative p-2 rounded-xl border border-[#E8DDCC] bg-[#F8F6F1] hover:border-[#8A7158] transition-colors"
              aria-label="Enquiry notifications"
            >
              <Bell className="w-4 h-4 text-[#252522]" />
              {newEnquiriesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#8A7158] text-white text-[9px] font-bold flex items-center justify-center">
                  {newEnquiriesCount}
                </span>
              )}
            </Link>

            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E8DDCC] bg-white hover:border-[#8A7158] text-xs font-medium text-[#252522] transition-colors"
            >
              <span>View Website</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#8A7158]" />
            </Link>

            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl border border-[#E8DDCC] bg-[#F8F6F1] hover:border-[#8A7158] transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-[#252522] text-[#F8F6F1] text-xs font-semibold flex items-center justify-center">
                  {profile.full_name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-semibold leading-tight text-[#252522]">
                    {profile.full_name}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-[#8A7158] font-medium">
                    {profile.role.replace("_", " ")}
                  </p>
                </div>
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-white border border-[#E8DDCC] shadow-xl py-2 z-50">
                  <Link
                    href="/admin/profile"
                    onClick={() => setProfileMenuOpen(false)}
                    className="block px-4 py-2 text-xs text-[#252522] hover:bg-[#F8F6F1]"
                  >
                    Admin Profile
                  </Link>
                  <Link
                    href="/admin/settings"
                    onClick={() => setProfileMenuOpen(false)}
                    className="block px-4 py-2 text-xs text-[#252522] hover:bg-[#F8F6F1]"
                  >
                    Website Settings
                  </Link>
                  <div className="my-1 border-t border-[#E8DDCC]" />
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
