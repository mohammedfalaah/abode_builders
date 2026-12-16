"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Save, Loader2 } from "lucide-react";
import { useToast } from "./ToastContext";
import ImagePickerField from "./ImagePickerField";

interface PageSeoRow {
  id: string;
  page_key: string;
  page_label: string;
  seo_title: string;
  meta_description: string;
  og_image: string;
  canonical_url: string;
  robots_index: boolean;
}

export default function SeoManager() {
  const { toast } = useToast();
  const [pages, setPages] = useState<PageSeoRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/seo");
      const json = await res.json();
      if (res.ok) setPages(json.pages || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSave = async (row: PageSeoRow) => {
    setSavingKey(row.page_key);
    try {
      const res = await fetch("/api/admin/seo", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(row),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Failed to save SEO", "error");
        return;
      }
      toast(`${row.page_label} SEO updated`, "success");
      loadData();
    } finally {
      setSavingKey(null);
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex justify-center text-[#8A7158]">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-[#E8DDCC] shadow-xs">
        <h2 className="text-sm font-semibold">Pages &amp; Search Engine Optimization</h2>
        <p className="text-xs text-[#252522]/60 mt-0.5">
          Manage SEO titles, meta descriptions, Open Graph images, canonical URLs, and indexing rules. Individual project SEO is managed in the Projects module.
        </p>
      </div>

      <div className="space-y-5">
        {pages.map((page) => (
          <div
            key={page.page_key}
            className="bg-white rounded-2xl border border-[#E8DDCC] p-6 shadow-xs space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-[#E8DDCC] pb-3">
              <div>
                <h3 className="text-sm font-semibold text-[#252522]">
                  {page.page_label}
                </h3>
                <span className="text-[10px] font-mono text-[#8A7158]">
                  key: {page.page_key}
                </span>
              </div>
              <label className="inline-flex items-center gap-2 font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={page.robots_index}
                  onChange={(e) =>
                    setPages(
                      pages.map((p) =>
                        p.page_key === page.page_key
                          ? { ...p, robots_index: e.target.checked }
                          : p
                      )
                    )
                  }
                />
                <span>Index in Search Engines (index/follow)</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold mb-1">SEO Title *</label>
                <input
                  value={page.seo_title}
                  onChange={(e) =>
                    setPages(
                      pages.map((p) =>
                        p.page_key === page.page_key
                          ? { ...p, seo_title: e.target.value }
                          : p
                      )
                    )
                  }
                  className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Canonical URL</label>
                <input
                  value={page.canonical_url || ""}
                  onChange={(e) =>
                    setPages(
                      pages.map((p) =>
                        p.page_key === page.page_key
                          ? { ...p, canonical_url: e.target.value }
                          : p
                      )
                    )
                  }
                  placeholder="https://abodebuilders.com/..."
                  className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Meta Description *</label>
              <textarea
                rows={2}
                value={page.meta_description}
                onChange={(e) =>
                  setPages(
                    pages.map((p) =>
                      p.page_key === page.page_key
                        ? { ...p, meta_description: e.target.value }
                        : p
                    )
                  )
                }
                className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
              />
            </div>

            <ImagePickerField
              label="Open Graph (OG) Social Image"
              value={page.og_image || ""}
              onChange={(url) =>
                setPages(
                  pages.map((p) =>
                    p.page_key === page.page_key ? { ...p, og_image: url } : p
                  )
                )
              }
              category="seo"
            />

            <div className="flex justify-end">
              <button
                onClick={() => handleSave(page)}
                disabled={savingKey === page.page_key}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-white font-semibold"
              >
                {savingKey === page.page_key ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                <span>Save SEO Settings</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
