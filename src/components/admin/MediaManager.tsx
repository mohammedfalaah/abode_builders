"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Upload, Search, Copy, Trash2, Loader2, Check } from "lucide-react";
import { useToast } from "./ToastContext";
import ConfirmModal from "./ConfirmModal";

interface MediaAsset {
  id: string;
  file_name: string;
  file_url: string;
  category: string;
  mime_type: string;
  file_size: number;
  caption: string;
  created_at: string;
}

export default function MediaManager() {
  const { toast } = useToast();
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [uploadCategory, setUploadCategory] = useState("general");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MediaAsset | null>(null);

  const loadAssets = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (categoryFilter !== "all") params.set("category", categoryFilter);
      if (search) params.set("search", search);

      const res = await fetch(`/api/admin/media?${params.toString()}`);
      const json = await res.json();
      if (res.ok) setAssets(json.assets || []);
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, search]);

  useEffect(() => {
    loadAssets();
  }, [loadAssets]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      for (const file of files) {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("category", uploadCategory);
        const res = await fetch("/api/admin/media", { method: "POST", body: fd });
        const json = await res.json();
        if (!res.ok) {
          toast(json.error || `Failed to upload ${file.name}`, "error");
        }
      }
      toast("Upload complete", "success");
      loadAssets();
    } finally {
      setUploading(false);
    }
  };

  const copyUrl = (asset: MediaAsset) => {
    navigator.clipboard.writeText(asset.file_url);
    setCopiedId(asset.id);
    toast("Image URL copied to clipboard", "info");
    setTimeout(() => setCopiedId(null), 2000);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/media?id=${deleteTarget.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast("Asset deleted from storage", "info");
      setDeleteTarget(null);
      loadAssets();
    }
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E8DDCC] shadow-xs flex flex-col xl:flex-row gap-4 items-stretch xl:items-center justify-between">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-center gap-2.5">
          <div className="relative lg:min-w-[200px]">
            <Search className="w-4 h-4 text-[#8A7158] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search file names..."
              className="w-full min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] pl-9 pr-3 py-2 text-xs outline-none"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full sm:w-auto min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-2 text-xs outline-none"
          >
            <option value="all">All Folders</option>
            <option value="projects">Projects</option>
            <option value="gallery">Gallery</option>
            <option value="team">Team</option>
            <option value="services">Services</option>
            <option value="hero">Hero</option>
            <option value="general">General</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex items-center gap-2.5">
          <select
            value={uploadCategory}
            onChange={(e) => setUploadCategory(e.target.value)}
            className="w-full lg:w-auto min-h-[44px] rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3 py-2 text-xs outline-none"
          >
            <option value="general">Folder: General</option>
            <option value="projects">Folder: Projects</option>
            <option value="gallery">Folder: Gallery</option>
            <option value="team">Folder: Team</option>
            <option value="services">Folder: Services</option>
          </select>

          <label className="w-full lg:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-white text-xs font-semibold cursor-pointer">
            {uploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            <span>{uploading ? "Uploading..." : "Upload Images"}</span>
            <input
              type="file"
              multiple
              accept="image/jpeg,image/jpg,image/png,image/webp"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {loading ? (
        <div className="py-16 flex justify-center text-[#8A7158]">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      ) : assets.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E8DDCC] py-16 text-center text-xs text-[#252522]/60">
          No media assets uploaded yet. Supported formats: JPG, JPEG, PNG, WebP (up to 10MB).
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="bg-white rounded-2xl border border-[#E8DDCC] overflow-hidden shadow-xs flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] bg-[#F8F6F1]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset.file_url}
                  alt={asset.file_name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-white/90 text-[10px] font-bold uppercase text-[#8A7158]">
                  {asset.category}
                </span>
              </div>

              <div className="p-3.5 space-y-2 text-xs">
                <p className="font-semibold text-[#252522] truncate" title={asset.file_name}>
                  {asset.file_name}
                </p>
                <div className="flex items-center justify-between text-[11px] text-[#252522]/55">
                  <span>{asset.mime_type.replace("image/", "").toUpperCase()}</span>
                  <span>{formatSize(asset.file_size)}</span>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <button
                    onClick={() => copyUrl(asset)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg bg-[#F8F6F1] border border-[#E8DDCC] hover:border-[#8A7158] text-[11px] font-medium"
                  >
                    {copiedId === asset.id ? (
                      <>
                        <Check className="w-3 h-3 text-[#777B63]" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy URL
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => setDeleteTarget(asset)}
                    className="p-1.5 rounded-lg border border-[#E8DDCC] text-red-600 hover:bg-red-50"
                    title="Delete asset"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Media Asset"
        description={`Permanently remove "${deleteTarget?.file_name}" from Supabase Storage?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
