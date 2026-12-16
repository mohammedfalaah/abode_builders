"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  Eye,
  Star,
  Globe,
  FileText,
  ArrowUp,
  ArrowDown,
  X,
  Loader2,
  ExternalLink,
  FolderPlus,
} from "lucide-react";
import { useToast } from "./ToastContext";
import ConfirmModal from "./ConfirmModal";
import ImagePickerField from "./ImagePickerField";
import {
  getCachedAdminData,
  setCachedAdminData,
  invalidateAdminCache,
} from "@/lib/cms/admin-cache";

interface GalleryItem {
  image_url: string;
  caption: string;
}

interface ProjectRow {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  headline: string;
  short_description: string;
  full_description: string;
  category_name: string;
  categories: string[];
  project_type: string;
  location: string;
  city: string;
  completion_year: string;
  built_up_area: string;
  site_footprint: string;
  architecture_style: string;
  project_status: "Completed" | "Ongoing" | "Featured" | "Concept";
  construction_duration: string;
  hero_image: string;
  thumbnail_image: string;
  overview: string;
  design_concept: string;
  living_experience: string;
  architecture_details: Array<{ title: string; detail: string }>;
  materials_used: Array<{ name: string; description: string }>;
  seo_title: string;
  seo_description: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at: string;
  project_gallery?: Array<{ id: string; image_url: string; caption: string; sort_order: number }>;
}

interface CategoryRow {
  id: string;
  name: string;
  slug: string;
  description: string;
  sort_order: number;
  is_active: boolean;
}

const EMPTY_PROJECT: Omit<ProjectRow, "id" | "created_at"> = {
  title: "",
  slug: "",
  tagline: "",
  headline: "",
  short_description: "",
  full_description: "",
  category_name: "Residential",
  categories: ["Residential"],
  project_type: "Private Residence",
  location: "",
  city: "",
  completion_year: "2025",
  built_up_area: "",
  site_footprint: "",
  architecture_style: "Tropical Contemporary",
  project_status: "Completed",
  construction_duration: "14 Months",
  hero_image: "",
  thumbnail_image: "",
  overview: "",
  design_concept: "",
  living_experience: "",
  architecture_details: [],
  materials_used: [],
  seo_title: "",
  seo_description: "",
  is_featured: false,
  is_published: true,
  sort_order: 0,
};

export default function ProjectsManager() {
  const { toast } = useToast();
  const cachedProj = getCachedAdminData<ProjectRow[]>("projects");
  const cachedCat = getCachedAdminData<CategoryRow[]>("categories");
  const [projects, setProjects] = useState<ProjectRow[]>(cachedProj.data || []);
  const [categories, setCategories] = useState<CategoryRow[]>(cachedCat.data || []);
  const [loading, setLoading] = useState(!cachedProj.data);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState<"sort_order" | "created_at" | "title">("sort_order");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  // Form Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [saving, setSaving] = useState(false);

  // Category Drawer
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [newCatDesc, setNewCatDesc] = useState("");

  // Delete Confirm
  const [deleteTarget, setDeleteTarget] = useState<ProjectRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async (force = false) => {
    const cProj = getCachedAdminData<ProjectRow[]>("projects");
    const cCat = getCachedAdminData<CategoryRow[]>("categories");
    if (!force && cProj.data && !cProj.isStale && cCat.data && !cCat.isStale) {
      setProjects(cProj.data);
      setCategories(cCat.data);
      setLoading(false);
      return;
    }
    if (!cProj.data) setLoading(true);
    try {
      const [projRes, catRes] = await Promise.all([
        fetch("/api/admin/projects"),
        fetch("/api/admin/categories"),
      ]);
      const projJson = await projRes.json();
      const catJson = await catRes.json();
      if (projRes.ok) {
        const list = projJson.projects || [];
        setProjects(list);
        setCachedAdminData("projects", list);
      }
      if (catRes.ok) {
        const cats = catJson.items || [];
        setCategories(cats);
        setCachedAdminData("categories", cats);
      }
    } catch {
      toast("Failed to load projects", "error");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const slugify = (val: string) =>
    val
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  const openCreateModal = () => {
    setEditingId(null);
    setForm({ ...EMPTY_PROJECT, sort_order: projects.length });
    setGallery([]);
    setModalOpen(true);
  };

  const openEditModal = (proj: ProjectRow) => {
    setEditingId(proj.id);
    setForm({
      title: proj.title,
      slug: proj.slug,
      tagline: proj.tagline || "",
      headline: proj.headline || "",
      short_description: proj.short_description || "",
      full_description: proj.full_description || "",
      category_name: proj.category_name || "Residential",
      categories: proj.categories || [proj.category_name || "Residential"],
      project_type: proj.project_type || "Private Residence",
      location: proj.location,
      city: proj.city,
      completion_year: proj.completion_year,
      built_up_area: proj.built_up_area,
      site_footprint: proj.site_footprint || "",
      architecture_style: proj.architecture_style || "Tropical Contemporary",
      project_status: proj.project_status || "Completed",
      construction_duration: proj.construction_duration || "14 Months",
      hero_image: proj.hero_image,
      thumbnail_image: proj.thumbnail_image,
      overview: proj.overview || "",
      design_concept: proj.design_concept || "",
      living_experience: proj.living_experience || "",
      architecture_details: proj.architecture_details || [],
      materials_used: proj.materials_used || [],
      seo_title: proj.seo_title || "",
      seo_description: proj.seo_description || "",
      is_featured: proj.is_featured,
      is_published: proj.is_published,
      sort_order: proj.sort_order ?? 0,
    });
    const sortedGallery = [...(proj.project_gallery || [])]
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
      .map((g) => ({ image_url: g.image_url, caption: g.caption || "" }));
    setGallery(sortedGallery);
    setModalOpen(true);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.slug || !form.hero_image || !form.thumbnail_image) {
      toast("Title, slug, hero image, and thumbnail image are required.", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...form,
        categories: form.categories.length > 0 ? form.categories : [form.category_name],
        gallery,
      };
      const url = editingId ? `/api/admin/projects/${editingId}` : "/api/admin/projects";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Failed to save project", "error");
        return;
      }

      toast(editingId ? "Project updated successfully" : "Project created successfully", "success");
      invalidateAdminCache("projects");
      invalidateAdminCache("overview");
      setModalOpen(false);
      await loadData(true);
    } catch {
      toast("Error saving project", "error");
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (proj: ProjectRow) => {
    const res = await fetch(`/api/admin/projects/${proj.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_published: !proj.is_published }),
    });
    if (res.ok) {
      toast(
        !proj.is_published ? "Project published live" : "Project moved to draft",
        "success"
      );
      invalidateAdminCache("projects");
      invalidateAdminCache("overview");
      loadData(true);
    } else {
      toast("Failed to update status", "error");
    }
  };

  const toggleFeatured = async (proj: ProjectRow) => {
    const res = await fetch(`/api/admin/projects/${proj.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_featured: !proj.is_featured }),
    });
    if (res.ok) {
      toast(
        !proj.is_featured ? "Marked as Featured" : "Removed from Featured",
        "success"
      );
      loadData();
    }
  };

  const handleOrderChange = async (proj: ProjectRow, delta: number) => {
    const res = await fetch(`/api/admin/projects/${proj.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sort_order: Math.max(0, (proj.sort_order ?? 0) + delta) }),
    });
    if (res.ok) loadData();
  };

  const handleDeleteProject = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/projects/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast("Project deleted", "info");
        invalidateAdminCache("projects");
        invalidateAdminCache("overview");
        setDeleteTarget(null);
        loadData(true);
      } else {
        toast("Failed to delete project", "error");
      }
    } finally {
      setDeleting(false);
    }
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newCatName.trim(),
        slug: slugify(newCatName),
        description: newCatDesc.trim(),
        sort_order: categories.length + 1,
        is_active: true,
      }),
    });
    if (res.ok) {
      toast("Category added", "success");
      setNewCatName("");
      setNewCatDesc("");
      loadData();
    } else {
      toast("Failed to add category", "error");
    }
  };

  const handleDeleteCategory = async (id: string) => {
    const res = await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast("Category deleted", "info");
      loadData();
    }
  };

  // Filtered & sorted list
  const filtered = projects
    .filter((p) => {
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase());
      const matchesCat =
        filterCategory === "all" || p.category_name === filterCategory;
      const matchesStatus =
        filterStatus === "all" ||
        (filterStatus === "published" ? p.is_published : !p.is_published);
      return matchesSearch && matchesCat && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title);
      if (sortBy === "created_at")
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      return (a.sort_order ?? 0) - (b.sort_order ?? 0);
    });

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E8DDCC] shadow-xs flex flex-col xl:flex-row gap-3.5 items-stretch xl:items-center justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-2.5 flex-1">
          <div className="relative sm:col-span-2 lg:flex-1 lg:min-w-[200px] lg:max-w-xs">
            <Search className="w-4 h-4 text-[#8A7158] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search projects..."
              className="w-full min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] pl-10 pr-3 py-2 text-xs outline-none focus:border-[#8A7158]"
            />
          </div>

          <select
            value={filterCategory}
            onChange={(e) => {
              setFilterCategory(e.target.value);
              setPage(1);
            }}
            className="w-full lg:w-auto min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-2 text-xs outline-none"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => {
              setFilterStatus(e.target.value);
              setPage(1);
            }}
            className="w-full lg:w-auto min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-2 text-xs outline-none"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="w-full lg:w-auto min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-2 text-xs outline-none"
          >
            <option value="sort_order">Sort: Display Order</option>
            <option value="created_at">Sort: Newest First</option>
            <option value="title">Sort: A–Z</option>
          </select>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-2.5">
          <button
            onClick={() => setCatModalOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl border border-[#E8DDCC] bg-[#F8F6F1] hover:border-[#8A7158] text-xs font-medium text-[#252522]"
          >
            <FolderPlus className="w-3.5 h-3.5 text-[#8A7158]" />
            <span>Categories</span>
          </button>
          <button
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-[#F8F6F1] text-xs font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-[#E8DDCC] shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center text-[#8A7158] gap-2">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span className="text-xs">Loading projects...</span>
          </div>
        ) : paginated.length === 0 ? (
          <div className="py-20 text-center px-4">
            <p className="text-sm font-semibold text-[#252522]">No projects found</p>
            <p className="text-xs text-[#252522]/60 mt-1">
              Click &ldquo;Add Project&rdquo; to create your first architectural project.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Stacked Cards (< md) */}
            <div className="md:hidden divide-y divide-[#E8DDCC]">
              {paginated.map((proj) => (
                <div key={proj.id} className="p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-16 h-14 rounded-xl overflow-hidden bg-[#E8DDCC]/40 shrink-0 border border-[#E8DDCC]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={proj.thumbnail_image || proj.hero_image}
                        alt={proj.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-sm text-[#252522] truncate">
                        {proj.title}
                      </p>
                      <p className="text-[11px] text-[#8A7158] font-medium mt-0.5 truncate">
                        {proj.category_name} • {proj.location} ({proj.completion_year})
                      </p>
                      <p className="text-[11px] text-[#252522]/50 truncate">/{proj.slug}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => togglePublish(proj)}
                        className={`inline-flex items-center gap-1 min-h-[36px] px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                          proj.is_published
                            ? "bg-[#777B63]/15 text-[#777B63]"
                            : "bg-[#E8DDCC]/60 text-[#8A7158]"
                        }`}
                      >
                        {proj.is_published ? "Published" : "Draft"}
                      </button>
                      <button
                        onClick={() => toggleFeatured(proj)}
                        className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border ${
                          proj.is_featured
                            ? "bg-[#D8C3A5]/40 border-[#8A7158] text-[#8A7158]"
                            : "border-[#E8DDCC] text-[#252522]/40"
                        }`}
                        title="Toggle Featured"
                      >
                        <Star className={`w-4 h-4 ${proj.is_featured ? "fill-current" : ""}`} />
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/projects/${proj.slug}`}
                        target="_blank"
                        className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#E8DDCC] text-[#252522]/80"
                        title="View live"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <button
                        onClick={() => openEditModal(proj)}
                        className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#E8DDCC] text-[#252522]/80"
                        title="Edit"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(proj)}
                        className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#E8DDCC] text-red-600"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop & Tablet Table (md+) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8F6F1] border-b border-[#E8DDCC] text-[10px] uppercase tracking-wider text-[#8A7158] font-bold">
                  <th className="py-3.5 px-4">Project</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Year</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Featured</th>
                  <th className="py-3.5 px-4">Order</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DDCC] text-xs">
                {paginated.map((proj) => (
                  <tr key={proj.id} className="hover:bg-[#F8F6F1]/60 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-10 rounded-lg overflow-hidden bg-[#E8DDCC]/40 shrink-0 border border-[#E8DDCC]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={proj.thumbnail_image || proj.hero_image}
                            alt={proj.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-[#252522]">{proj.title}</p>
                          <p className="text-[11px] text-[#252522]/55">/{proj.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-[#252522]/80">{proj.category_name}</td>
                    <td className="py-3.5 px-4 text-[#252522]/80">{proj.location}</td>
                    <td className="py-3.5 px-4 text-[#252522]/80">{proj.completion_year}</td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => togglePublish(proj)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          proj.is_published
                            ? "bg-[#777B63]/15 text-[#777B63]"
                            : "bg-[#E8DDCC]/60 text-[#8A7158]"
                        }`}
                      >
                        {proj.is_published ? (
                          <>
                            <Globe className="w-3 h-3" /> Published
                          </>
                        ) : (
                          <>
                            <FileText className="w-3 h-3" /> Draft
                          </>
                        )}
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => toggleFeatured(proj)}
                        className={`p-1.5 rounded-lg border transition-colors ${
                          proj.is_featured
                            ? "bg-[#D8C3A5]/40 border-[#8A7158] text-[#8A7158]"
                            : "border-[#E8DDCC] text-[#252522]/30 hover:text-[#8A7158]"
                        }`}
                        title="Toggle Featured"
                      >
                        <Star className={`w-3.5 h-3.5 ${proj.is_featured ? "fill-current" : ""}`} />
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1">
                        <span className="w-5 text-center font-mono text-[11px]">
                          {proj.sort_order}
                        </span>
                        <button
                          onClick={() => handleOrderChange(proj, -1)}
                          className="p-1 rounded hover:bg-[#E8DDCC]/50"
                          title="Move up"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleOrderChange(proj, 1)}
                          className="p-1 rounded hover:bg-[#E8DDCC]/50"
                          title="Move down"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/projects/${proj.slug}`}
                          target="_blank"
                          className="p-1.5 rounded-lg border border-[#E8DDCC] hover:border-[#8A7158] text-[#252522]/70"
                          title="View live page"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => openEditModal(proj)}
                          className="p-1.5 rounded-lg border border-[#E8DDCC] hover:border-[#8A7158] text-[#252522]/70"
                          title="Edit project"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(proj)}
                          className="p-1.5 rounded-lg border border-[#E8DDCC] hover:border-red-400 text-red-600"
                          title="Delete project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-4 py-3 border-t border-[#E8DDCC] bg-[#F8F6F1]/50 flex items-center justify-between text-xs">
            <span className="text-[#252522]/60">
              Page {page} of {totalPages} ({filtered.length} projects)
            </span>
            <div className="flex gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="px-3 py-1 rounded-lg border border-[#E8DDCC] bg-white disabled:opacity-40"
              >
                Previous
              </button>
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="px-3 py-1 rounded-lg border border-[#E8DDCC] bg-white disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Project Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[80] bg-[#252522]/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-3xl border border-[#E8DDCC] shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E8DDCC] flex items-center justify-between bg-[#F8F6F1]">
              <div>
                <h2 className="text-base font-semibold text-[#252522]">
                  {editingId ? "Edit Project" : "Create New Project"}
                </h2>
                <p className="text-[11px] text-[#8A7158]">
                  Published projects automatically generate a live cinematic detail page.
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white text-[#252522]/60"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="p-6 overflow-y-auto space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-[#8A7158] font-bold border-b border-[#E8DDCC] pb-2">
                  Basic Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Project Title *</label>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setForm((f) => ({
                          ...f,
                          title,
                          slug: editingId ? f.slug : slugify(title),
                        }));
                      }}
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none focus:border-[#8A7158]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Project Slug *</label>
                    <input
                      type="text"
                      required
                      value={form.slug}
                      onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none focus:border-[#8A7158]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Category *</label>
                    <select
                      value={form.category_name}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          category_name: e.target.value,
                          categories: [e.target.value],
                        })
                      }
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                      {categories.length === 0 && (
                        <>
                          <option value="Residential">Residential</option>
                          <option value="Luxury Villas">Luxury Villas</option>
                          <option value="Contemporary Homes">Contemporary Homes</option>
                          <option value="Interior Projects">Interior Projects</option>
                        </>
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Project Type *</label>
                    <input
                      type="text"
                      required
                      value={form.project_type}
                      onChange={(e) => setForm({ ...form, project_type: e.target.value })}
                      placeholder="Private Residence"
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Location *</label>
                    <input
                      type="text"
                      required
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="Perinthalmanna, Kerala"
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">City *</label>
                    <input
                      type="text"
                      required
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Perinthalmanna"
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Completion Year *</label>
                    <input
                      type="text"
                      required
                      value={form.completion_year}
                      onChange={(e) => setForm({ ...form, completion_year: e.target.value })}
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Built-up Area *</label>
                    <input
                      type="text"
                      required
                      value={form.built_up_area}
                      onChange={(e) => setForm({ ...form, built_up_area: e.target.value })}
                      placeholder="4,850 sq.ft"
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Architecture Style</label>
                    <input
                      type="text"
                      value={form.architecture_style}
                      onChange={(e) => setForm({ ...form, architecture_style: e.target.value })}
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Project Status</label>
                    <select
                      value={form.project_status}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          project_status: e.target.value as ProjectRow["project_status"],
                        })
                      }
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                    >
                      <option value="Completed">Completed</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Featured">Featured</option>
                      <option value="Concept">Concept</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Short Description / Tagline</label>
                  <input
                    type="text"
                    value={form.tagline}
                    onChange={(e) => setForm({ ...form, tagline: e.target.value, short_description: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Project Images */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-[#8A7158] font-bold border-b border-[#E8DDCC] pb-2">
                  Project Images & Gallery
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ImagePickerField
                    label="Main Hero Image *"
                    value={form.hero_image}
                    onChange={(url) => setForm({ ...form, hero_image: url })}
                    category="projects"
                  />
                  <ImagePickerField
                    label="Thumbnail Image *"
                    value={form.thumbnail_image}
                    onChange={(url) => setForm({ ...form, thumbnail_image: url })}
                    category="projects"
                  />
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#252522]">
                      Project Gallery ({gallery.length} images)
                    </span>
                    <button
                      type="button"
                      onClick={() => setGallery([...gallery, { image_url: "", caption: "" }])}
                      className="text-xs text-[#8A7158] hover:text-[#252522] font-semibold"
                    >
                      + Add Gallery Image
                    </button>
                  </div>
                  {gallery.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                    >
                      <div className="sm:col-span-6">
                        <input
                          type="url"
                          placeholder="Image URL"
                          value={item.image_url}
                          onChange={(e) => {
                            const next = [...gallery];
                            next[idx].image_url = e.target.value;
                            setGallery(next);
                          }}
                          className="w-full rounded-lg bg-white border border-[#E8DDCC] px-3 py-1.5 text-xs outline-none"
                        />
                      </div>
                      <div className="sm:col-span-5">
                        <input
                          type="text"
                          placeholder="Image caption"
                          value={item.caption}
                          onChange={(e) => {
                            const next = [...gallery];
                            next[idx].caption = e.target.value;
                            setGallery(next);
                          }}
                          className="w-full rounded-lg bg-white border border-[#E8DDCC] px-3 py-1.5 text-xs outline-none"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setGallery(gallery.filter((_, i) => i !== idx))}
                        className="sm:col-span-1 text-red-600 text-xs font-medium hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Story */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-[#8A7158] font-bold border-b border-[#E8DDCC] pb-2">
                  Project Story
                </h3>
                <div>
                  <label className="block text-xs font-semibold mb-1">Project Overview</label>
                  <textarea
                    rows={3}
                    value={form.overview}
                    onChange={(e) => setForm({ ...form, overview: e.target.value, full_description: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Design Concept</label>
                  <textarea
                    rows={3}
                    value={form.design_concept}
                    onChange={(e) => setForm({ ...form, design_concept: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Living Experience</label>
                  <textarea
                    rows={2}
                    value={form.living_experience}
                    onChange={(e) => setForm({ ...form, living_experience: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
              </div>

              {/* SEO & Toggles */}
              <div className="space-y-4">
                <h3 className="text-xs uppercase tracking-widest text-[#8A7158] font-bold border-b border-[#E8DDCC] pb-2">
                  SEO & Publishing
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">SEO Title</label>
                    <input
                      type="text"
                      value={form.seo_title}
                      onChange={(e) => setForm({ ...form, seo_title: e.target.value })}
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">SEO Description</label>
                    <input
                      type="text"
                      value={form.seo_description}
                      onChange={(e) => setForm({ ...form, seo_description: e.target.value })}
                      className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 pt-2">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_published}
                      onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                      className="rounded accent-[#252522]"
                    />
                    <span>Published (Visible on public website)</span>
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.is_featured}
                      onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                      className="rounded accent-[#8A7158]"
                    />
                    <span>Featured Project (Show on Homepage)</span>
                  </label>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E8DDCC] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-[#E8DDCC] text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-[#F8F6F1] text-xs font-semibold flex items-center gap-2 disabled:opacity-50"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingId ? "Update Project" : "Save Project"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Categories Management Modal */}
      {catModalOpen && (
        <div className="fixed inset-0 z-[80] bg-[#252522]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E8DDCC] shadow-2xl max-w-lg w-full p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold">Manage Project Categories</h3>
              <button onClick={() => setCatModalOpen(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateCategory} className="space-y-3">
              <input
                type="text"
                placeholder="New category name (e.g. Luxury Villas)"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-xs outline-none"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Short description"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  className="flex-1 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-xs outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#252522] text-white text-xs font-semibold"
                >
                  Add
                </button>
              </div>
            </form>

            <div className="divide-y divide-[#E8DDCC] max-h-64 overflow-y-auto">
              {categories.map((c) => (
                <div key={c.id} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-[11px] text-[#252522]/55">{c.slug}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteCategory(c.id)}
                    className="text-red-600 hover:underline text-xs"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Project"
        description={`Are you sure you want to permanently delete "${deleteTarget?.title}"? This action cannot be undone.`}
        loading={deleting}
        onConfirm={handleDeleteProject}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
