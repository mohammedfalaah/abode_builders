"use client";

import React, { useState } from "react";
import { Upload, Image as ImageIcon, Loader2 } from "lucide-react";
import { useToast } from "./ToastContext";

interface ImagePickerFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  category?: string;
  error?: string;
}

export default function ImagePickerField({
  label,
  value,
  onChange,
  category = "general",
  error,
}: ImagePickerFieldProps) {
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("category", category);

      const res = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Failed to upload image", "error");
        return;
      }
      onChange(json.asset.file_url);
      toast("Image uploaded to Supabase Storage", "success");
    } catch {
      toast("Upload failed. Check your connection.", "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A7158]">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="w-16 h-16 rounded-xl border border-[#E8DDCC] bg-[#F8F6F1] overflow-hidden shrink-0 flex items-center justify-center">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt={label}
              className="w-full h-full object-cover"
            />
          ) : (
            <ImageIcon className="w-5 h-5 text-[#B5A18A]" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <input
            type="url"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://... or upload an image"
            className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] focus:border-[#8A7158] px-3.5 py-2 text-xs text-[#252522] outline-none"
          />

          <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-[#E8DDCC] hover:border-[#8A7158] text-[11px] font-medium text-[#252522] cursor-pointer transition-colors">
            {uploading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#8A7158]" />
            ) : (
              <Upload className="w-3.5 h-3.5 text-[#8A7158]" />
            )}
            <span>{uploading ? "Uploading..." : "Upload Image (JPG, PNG, WebP)"}</span>
            <input
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/webp"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
