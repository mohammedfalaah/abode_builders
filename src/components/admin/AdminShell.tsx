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
  PanelLeftClose,
  PanelLeftOpen,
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
  const [compactSidebar, setCompactSidebar] = useState(false);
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
    setProfileMenuOpen(false);
  }, [pathname]);

  // Prevent background scrolling & support Escape key when mobile drawer is open
  useEffect(() => {
    if (!sidebarOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sidebarOpen]);

  // Close profile menu on Escape
  useEffect(() => {
    if (!profileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setProfileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [profileMenuOpen]);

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
    <div className="min-h-screen bg-[#F8F6F1] text-[#252522] flex overflow-x-hidden">
      {/* Mobile Slide-in Drawer Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-[#252522]/45 backdrop-blur-xs md:hidden transition-opacity"
        />
      )}

      {/* Left Sidebar: Mobile Drawer (<md), Tablet Compact/Collapsible (md..lg), Desktop Fixed (lg+) */}
      <aside
        aria-label="Admin Navigation Sidebar"
        className={`fixed md:sticky top-0 left-0 z-50 h-dvh bg-white border-r border-[#E8DDCC] flex flex-col justify-between transition-all duration-300 ease-out shrink-0 ${
          sidebarOpen ? "translate-x-0 w-72" : "-translate-x-full md:translate-x-0"
        } ${compactSidebar ? "md:w-20" : "md:w-64 lg:w-68"}`}
      >
        {/* Top Logo & Collapse Controls */}
        <div className="p-4 lg:p-5 border-b border-[#E8DDCC] flex items-center justify-between gap-2 min-h-[68px]">
          <Link
            href="/admin"
            prefetch={true}
            className={`flex items-center gap-2.5 min-w-0 ${compactSidebar ? "md:justify-center md:w-full" : ""}`}
          >
            {compactSidebar ? (
              <span className="hidden md:flex w-9 h-9 rounded-xl bg-[#252522] text-[#F8F6F1] text-sm font-bold items-center justify-center shrink-0">
                A
              </span>
            ) : (
              <>
                <div className="relative h-8 w-28 sm:w-32 shrink-0">
                  <Image
                    src="/logo-dark.png"
                    alt="ABODE BUILDERS"
                    fill
                    priority
                    className="object-contain object-left"
                  />
                </div>
                <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#F8F6F1] border border-[#D8C3A5] text-[#8A7158] font-semibold shrink-0">
                  CMS
                </span>
              </>
            )}
          </Link>

          {/* Mobile Close Button (44px touch target) */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl text-[#252522]/70 hover:bg-[#F8F6F1] shrink-0"
            aria-label="Close navigation drawer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Tablet/Desktop Compact Mode Toggle */}
          <button
            onClick={() => setCompactSidebar((v) => !v)}
            className={`hidden md:flex w-8 h-8 items-center justify-center rounded-lg text-[#8A7158] hover:bg-[#F8F6F1] transition-colors shrink-0 ${
              compactSidebar ? "md:hidden" : ""
            }`}
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose className="w-4 h-4" />
          </button>
        </div>

        {/* Expand button when compact */}
        {compactSidebar && (
          <div className="hidden md:flex justify-center pt-2">
            <button
              onClick={() => setCompactSidebar(false)}
              className="w-10 h-10 flex items-center justify-center rounded-xl text-[#8A7158] hover:bg-[#F8F6F1] transition-colors"
              title="Expand sidebar"
              aria-label="Expand sidebar"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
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
                title={compactSidebar ? item.name : undefined}
                onClick={() => {
                  if (pathname !== item.href) setPendingPath(item.href);
                  setSidebarOpen(false);
                }}
                className={`flex items-center justify-between min-h-[44px] px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                  compactSidebar ? "md:justify-center md:px-0" : ""
                } ${
                  isActive
                    ? "bg-[#252522] text-[#F8F6F1] shadow-sm"
                    : "text-[#252522]/80 hover:bg-[#F8F6F1] hover:text-[#252522]"
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? "text-[#D8C3A5]" : "text-[#8A7158]"
                    }`}
                  />
                  <span className={`truncate ${compactSidebar ? "md:hidden" : ""}`}>
                    {item.name}
                  </span>
                </span>
                {item.name === "Customer Enquiries" && newEnquiriesCount > 0 && !compactSidebar && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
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
        <div className="p-3 border-t border-[#E8DDCC] space-y-1 bg-[#F8F6F1]/50">
          <Link
            href="/admin/profile"
            prefetch={true}
            title={compactSidebar ? "Admin Profile" : undefined}
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-medium text-[#252522]/80 hover:bg-white transition-colors ${
              compactSidebar ? "md:justify-center md:px-0" : ""
            }`}
          >
            <UserCircle className="w-4 h-4 text-[#8A7158] shrink-0" />
            <span className={compactSidebar ? "md:hidden" : ""}>Admin Profile</span>
          </Link>
          <Link
            href="/admin/profile#password"
            prefetch={true}
            title={compactSidebar ? "Change Password" : undefined}
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-medium text-[#252522]/80 hover:bg-white transition-colors ${
              compactSidebar ? "md:justify-center md:px-0" : ""
            }`}
          >
            <KeyRound className="w-4 h-4 text-[#8A7158] shrink-0" />
            <span className={compactSidebar ? "md:hidden" : ""}>Change Password</span>
          </Link>
          <button
            onClick={handleLogout}
            title={compactSidebar ? "Logout" : undefined}
            className={`w-full flex items-center gap-3 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-medium text-red-700 hover:bg-red-50 transition-colors ${
              compactSidebar ? "md:justify-center md:px-0" : ""
            }`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span className={compactSidebar ? "md:hidden" : ""}>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 w-full">
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E8DDCC] px-3 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2 sm:gap-4 min-h-[68px]">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            {/* Mobile Hamburger Button (44px touch target) */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-xl border border-[#E8DDCC] bg-[#F8F6F1] text-[#252522] shrink-0"
              aria-label="Open navigation menu"
              aria-expanded={sidebarOpen}
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-[#8A7158] font-medium truncate">
                <span className="hidden xs:inline">Admin</span>
                <ChevronRight className="w-3 h-3 hidden xs:inline shrink-0" />
                <span className="truncate">{breadcrumb}</span>
              </div>
              <h1 className="text-base sm:text-xl font-semibold text-[#252522] truncate">
                {title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <form onSubmit={handleGlobalSearch} className="hidden xl:block relative">
              <Search className="w-3.5 h-3.5 text-[#8A7158] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search projects..."
                className="w-52 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] focus:border-[#8A7158] pl-9 pr-3 py-2 text-xs outline-none"
              />
            </form>

            <Link
              href="/admin/enquiries"
              prefetch={true}
              className="relative w-10 h-10 sm:w-10 sm:h-10 flex items-center justify-center rounded-xl border border-[#E8DDCC] bg-[#F8F6F1] hover:border-[#8A7158] transition-colors shrink-0"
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
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border border-[#E8DDCC] bg-white hover:border-[#8A7158] text-xs font-medium text-[#252522] transition-colors"
            >
              <span>View Website</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#8A7158]" />
            </Link>

            <div className="relative">
              <button
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                aria-expanded={profileMenuOpen}
                aria-label="Admin profile menu"
                className="flex items-center gap-2 min-h-[40px] pl-1.5 pr-2 sm:pr-3 py-1.5 rounded-xl border border-[#E8DDCC] bg-[#F8F6F1] hover:border-[#8A7158] transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-[#252522] text-[#F8F6F1] text-xs font-semibold flex items-center justify-center shrink-0">
                  {profile.full_name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-xs font-semibold leading-tight text-[#252522]">
                    {profile.full_name}
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-[#8A7158] font-medium">
                    {profile.role.replace("_", " ")}
                  </p>
                </div>
              </button>

              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-[#E8DDCC] shadow-xl py-2 z-50">
                  <Link
                    href="/admin/profile"
                    onClick={() => setProfileMenuOpen(false)}
                    className="block px-4 py-2.5 text-xs text-[#252522] hover:bg-[#F8F6F1]"
                  >
                    Admin Profile
                  </Link>
                  <Link
                    href="/admin/settings"
                    onClick={() => setProfileMenuOpen(false)}
                    className="block px-4 py-2.5 text-xs text-[#252522] hover:bg-[#F8F6F1]"
                  >
                    Website Settings
                  </Link>
                  <Link
                    href="/"
                    target="_blank"
                    onClick={() => setProfileMenuOpen(false)}
                    className="sm:hidden block px-4 py-2.5 text-xs text-[#8A7158] font-medium hover:bg-[#F8F6F1]"
                  >
                    View Website ↗
                  </Link>
                  <div className="my-1 border-t border-[#E8DDCC]" />
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 text-xs text-red-600 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-3.5 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto min-w-0">
          {children}
        </main>
      </div>
    </div>
  );
}
