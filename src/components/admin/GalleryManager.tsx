"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Upload, Search, Trash2, Loader2, ArrowUp, ArrowDown } from "lucide-react";
import { useToast } from "./ToastContext";
import ConfirmModal from "./ConfirmModal";

interface GalleryRow {
  id: string;
  project_id: string | null;
  image_url: string;
  caption: string;
  category: string;
  sort_order: number;
  projects?: { id: string; title: string; slug: string } | null;
}

interface ProjectOption {
  id: string;
  title: string;
}

export default function GalleryManager() {
  const { toast } = useToast();
  const [items, setItems] = useState<GalleryRow[]>([]);
  const [projects, setProjects] = useState<ProjectOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [filterProject, setFilterProject] = useState("all");
  const [uploadProjectId, setUploadProjectId] = useState("");
  const [uploadCategory, setUploadCategory] = useState("Exterior");
  const [deleteTarget, setDeleteTarget] = useState<GalleryRow | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [galRes, projRes] = await Promise.all([
        fetch("/api/admin/gallery"),
        fetch("/api/admin/projects"),
      ]);
      const galJson = await galRes.json();
      const projJson = await projRes.json();
      if (galRes.ok) setItems(galJson.items || []);
      if (projRes.ok) setProjects(projJson.projects || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleMultiUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    try {
      for (let i = 0; i < files.length; i++) {
        const fd = new FormData();
        fd.append("file", files[i]);
        fd.append("category", "gallery");

        const mediaRes = await fetch("/api/admin/media", {
          method: "POST",
          body: fd,
        });
        const mediaJson = await mediaRes.json();
        if (!mediaRes.ok) {
          toast(mediaJson.error || `Failed to upload ${files[i].name}`, "error");
          continue;
        }

        await fetch("/api/admin/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            project_id: uploadProjectId || null,
            image_url: mediaJson.asset.file_url,
            caption: files[i].name.replace(/\.[^/.]+$/, ""),
            category: uploadCategory,
            sort_order: items.length + i,
          }),
        });
      }
      toast(`${files.length} image(s) added to gallery`, "success");
      loadData();
    } finally {
      setUploading(false);
    }
  };

  const updateItem = async (id: string, updates: Partial<GalleryRow>) => {
    const res = await fetch("/api/admin/gallery", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...updates }),
    });
    if (res.ok) {
      toast("Gallery item updated", "success");
      loadData();
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/gallery?id=${deleteTarget.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast("Image removed from gallery", "info");
      setDeleteTarget(null);
      loadData();
    }
  };

  const filtered = items.filter((item) => {
    const matchSearch =
      !search ||
      (item.caption || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.projects?.title || "").toLowerCase().includes(search.toLowerCase());
    const matchProject =
      filterProject === "all" || item.project_id === filterProject;
    return matchSearch && matchProject;
  });

  return (
    <div className="space-y-6">
      {/* Multi-Upload & Assign Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E8DDCC] shadow-xs flex flex-col xl:flex-row gap-4 items-stretch xl:items-center justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-2.5">
          <div className="relative lg:min-w-[200px]">
            <Search className="w-4 h-4 text-[#8A7158] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search captions or projects..."
              className="w-full min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] pl-9 pr-3 py-2 text-xs outline-none"
            />
          </div>

          <select
            value={filterProject}
            onChange={(e) => setFilterProject(e.target.value)}
            className="w-full sm:w-auto min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-2 text-xs outline-none"
          >
            <option value="all">All Projects</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-wrap items-center gap-2.5">
          <select
            value={uploadProjectId}
            onChange={(e) => setUploadProjectId(e.target.value)}
            className="w-full lg:w-auto min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-2 text-xs outline-none"
          >
            <option value="">Assign to Project (Optional)</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>

          <select
            value={uploadCategory}
            onChange={(e) => setUploadCategory(e.target.value)}
            className="w-full lg:w-auto min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-2 text-xs outline-none"
          >
            <option value="Exterior">Exterior</option>
            <option value="Interior">Interior</option>
            <option value="Courtyard">Courtyard</option>
            <option value="Materials">Materials</option>
          </select>

          <label className="w-full lg:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-white text-xs font-semibold cursor-pointer transition-colors">
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            <span>{uploading ? "Uploading..." : "Upload Multiple"}</span>
            <input
              type="file"
              multiple
              accept="image/jpeg,image/jpg,image/png,image/webp"
              onChange={handleMultiUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Gallery Grid */}
      {loading ? (
        <div className="py-16 flex justify-center text-[#8A7158]">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E8DDCC] py-16 text-center text-xs text-[#252522]/60">
          No gallery images found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E8DDCC] overflow-hidden shadow-xs flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-[#F8F6F1]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image_url}
                  alt={item.caption || "Gallery image"}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-bold uppercase text-[#252522]">
                  {item.category}
                </span>
              </div>

              <div className="p-4 space-y-3 text-xs">
                <input
                  defaultValue={item.caption || ""}
                  onBlur={(e) => {
                    if (e.target.value !== item.caption) {
                      updateItem(item.id, { caption: e.target.value });
                    }
                  }}
                  placeholder="Image caption..."
                  className="w-full rounded-lg bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-1.5 text-xs outline-none"
                />

                <div className="flex items-center justify-between gap-2">
                  <select
                    value={item.project_id || ""}
                    onChange={(e) =>
                      updateItem(item.id, { project_id: e.target.value || null })
                    }
                    className="flex-1 rounded-lg bg-[#F8F6F1] border border-[#E8DDCC] px-2.5 py-1.5 text-[11px] outline-none"
                  >
                    <option value="">Unassigned</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() =>
                        updateItem(item.id, {
                          sort_order: Math.max(0, item.sort_order - 1),
                        })
                      }
                      className="p-1.5 rounded-lg border border-[#E8DDCC]"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() =>
                        updateItem(item.id, { sort_order: item.sort_order + 1 })
                      }
                      className="p-1.5 rounded-lg border border-[#E8DDCC]"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(item)}
                      className="p-1.5 rounded-lg border border-[#E8DDCC] text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Remove Gallery Image"
        description="Remove this image from the project gallery?"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
