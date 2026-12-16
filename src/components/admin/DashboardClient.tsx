"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Users,
  Inbox,
  Sparkles,
  MessageSquareQuote,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import { getCachedAdminData, setCachedAdminData } from "@/lib/cms/admin-cache";

interface OverviewData {
  stats: {
    totalProjects: number;
    publishedProjects: number;
    teamMembers: number;
    totalEnquiries: number;
    newEnquiries: number;
    publishedTestimonials: number;
  };
  statusCounts: Record<string, number>;
  recentEnquiries: Array<{
    id: string;
    customer_name: string;
    phone_number: string;
    project_location: string;
    project_type: string;
    status: string;
    created_at: string;
  }>;
  recentProjects: Array<{
    id: string;
    title: string;
    slug: string;
    category_name: string;
    location: string;
    completion_year: string;
    is_published: boolean;
    is_featured: boolean;
  }>;
}

export default function DashboardClient() {
  const cached = getCachedAdminData<OverviewData>("overview");
  const [data, setData] = useState<OverviewData | null>(cached.data);
  const [loading, setLoading] = useState(!cached.data);

  useEffect(() => {
    if (cached.data && !cached.isStale) return;
    fetch("/api/admin/overview")
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json) {
          setData(json);
          setCachedAdminData("overview", json);
        }
      })
      .finally(() => setLoading(false));
  }, [cached.data, cached.isStale]);

  if (loading && !data) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-20 rounded-2xl bg-white border border-[#E8DDCC]" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-white border border-[#E8DDCC]" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-44 rounded-2xl bg-white border border-[#E8DDCC]" />
          <div className="h-44 rounded-2xl bg-white border border-[#E8DDCC]" />
        </div>
      </div>
    );
  }

  const stats = data?.stats || {
    totalProjects: 0,
    publishedProjects: 0,
    teamMembers: 0,
    totalEnquiries: 0,
    newEnquiries: 0,
    publishedTestimonials: 0,
  };

  const statCards = [
    { label: "Total Projects", value: stats.totalProjects, icon: Building2, href: "/admin/projects" },
    { label: "Published Projects", value: stats.publishedProjects, icon: CheckCircle2, href: "/admin/projects" },
    { label: "Team Members", value: stats.teamMembers, icon: Users, href: "/admin/team" },
    { label: "Total Enquiries", value: stats.totalEnquiries, icon: Inbox, href: "/admin/enquiries" },
    { label: "New Enquiries", value: stats.newEnquiries, icon: Sparkles, href: "/admin/enquiries" },
    { label: "Published Testimonials", value: stats.publishedTestimonials, icon: MessageSquareQuote, href: "/admin/testimonials" },
  ];

  const draftCount = Math.max(0, stats.totalProjects - stats.publishedProjects);

  return (
    <div className="space-y-8">
      {/* Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-[#E8DDCC] shadow-xs">
        <div>
          <h2 className="text-sm font-semibold text-[#252522]">Quick Actions</h2>
          <p className="text-xs text-[#252522]/60 mt-0.5">
            Create new portfolio entries or review incoming homeowner leads.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap gap-2.5 w-full md:w-auto">
          <Link
            href="/admin/projects?new=1"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-[#F8F6F1] text-xs font-semibold transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Project</span>
          </Link>
          <Link
            href="/admin/team?new=1"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] hover:border-[#8A7158] text-xs font-medium text-[#252522] transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-[#8A7158]" />
            <span>Add Team Member</span>
          </Link>
          <Link
            href="/admin/services?new=1"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] hover:border-[#8A7158] text-xs font-medium text-[#252522] transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-[#8A7158]" />
            <span>Add Service</span>
          </Link>
          <Link
            href="/admin/enquiries"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#E8DDCC]/50 hover:bg-[#E8DDCC] text-xs font-semibold text-[#252522] transition-colors"
          >
            <span>View Enquiries</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 6 KPI Stat Cards */}
      <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5 sm:gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="bg-white p-5 rounded-2xl border border-[#E8DDCC] hover:border-[#8A7158] transition-all shadow-xs group"
            >
              <div className="w-9 h-9 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] flex items-center justify-center mb-3 group-hover:bg-[#252522] group-hover:text-white transition-colors">
                <Icon className="w-4 h-4 text-[#8A7158] group-hover:text-[#D8C3A5]" />
              </div>
              <p className="text-2xl font-semibold text-[#252522]">{card.value}</p>
              <p className="text-[11px] text-[#252522]/65 font-medium mt-1">
                {card.label}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Status Overview Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enquiry Status Overview */}
        <div className="bg-white p-6 rounded-2xl border border-[#E8DDCC] shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-[#252522]">
              Enquiry Status Overview
            </h3>
            <Link
              href="/admin/enquiries"
              className="text-xs text-[#8A7158] hover:text-[#252522] font-medium"
            >
              Manage All →
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {Object.entries(data?.statusCounts || {}).map(([key, count]) => (
              <div
                key={key}
                className="p-3.5 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] text-center"
              >
                <p className="text-xl font-semibold text-[#252522]">{count}</p>
                <p className="text-[10px] uppercase tracking-wider text-[#8A7158] font-bold mt-1">
                  {key.replace("_", " ")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Project Publication Status */}
        <div className="bg-white p-6 rounded-2xl border border-[#E8DDCC] shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm font-semibold text-[#252522]">
              Project Publication Status
            </h3>
            <Link
              href="/admin/projects"
              className="text-xs text-[#8A7158] hover:text-[#252522] font-medium"
            >
              Manage Projects →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC]">
              <p className="text-2xl font-semibold text-[#252522]">
                {stats.publishedProjects}
              </p>
              <p className="text-xs text-[#777B63] font-semibold mt-1">
                Published Live
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC]">
              <p className="text-2xl font-semibold text-[#252522]">{draftCount}</p>
              <p className="text-xs text-[#8A7158] font-semibold mt-1">
                Draft / Unpublished
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Enquiries & Recent Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Enquiries */}
        <div className="bg-white p-6 rounded-2xl border border-[#E8DDCC] shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#252522]">Recent Enquiries</h3>
            <Link href="/admin/enquiries" className="text-xs text-[#8A7158] font-medium">
              View All
            </Link>
          </div>
          {!data?.recentEnquiries?.length ? (
            <p className="text-xs text-[#252522]/55 py-8 text-center">
              No enquiries recorded yet.
            </p>
          ) : (
            <div className="divide-y divide-[#E8DDCC]">
              {data.recentEnquiries.map((enq) => (
                <div key={enq.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#252522] truncate">
                      {enq.customer_name}
                    </p>
                    <p className="text-[11px] text-[#252522]/60 truncate">
                      {enq.project_type} • {enq.project_location}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#F8F6F1] border border-[#E8DDCC] text-[10px] uppercase font-bold text-[#8A7158] shrink-0">
                    {enq.status.replace("_", " ")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Projects */}
        <div className="bg-white p-6 rounded-2xl border border-[#E8DDCC] shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[#252522]">Recent Projects</h3>
            <Link href="/admin/projects" className="text-xs text-[#8A7158] font-medium">
              View All
            </Link>
          </div>
          {!data?.recentProjects?.length ? (
            <p className="text-xs text-[#252522]/55 py-8 text-center">
              No projects in database yet.
            </p>
          ) : (
            <div className="divide-y divide-[#E8DDCC]">
              {data.recentProjects.map((proj) => (
                <div key={proj.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#252522] truncate">
                      {proj.title}
                    </p>
                    <p className="text-[11px] text-[#252522]/60 truncate">
                      {proj.category_name} • {proj.location} ({proj.completion_year})
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold shrink-0 ${
                      proj.is_published
                        ? "bg-[#777B63]/15 text-[#777B63]"
                        : "bg-[#E8DDCC]/60 text-[#8A7158]"
                    }`}
                  >
                    {proj.is_published ? "Published" : "Draft"}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
