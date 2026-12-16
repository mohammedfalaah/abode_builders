"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Save, Loader2, Eye, EyeOff } from "lucide-react";
import { useToast } from "./ToastContext";
import ImagePickerField from "./ImagePickerField";

interface HomepageSection {
  id: string;
  section_key: string;
  section_name: string;
  is_visible: boolean;
  sort_order: number;
  content: Record<string, string>;
}

interface StatRow {
  id: string;
  key: string;
  value: string;
  label: string;
  note: string;
  sort_order: number;
  is_active: boolean;
}

export default function HomepageManager() {
  const { toast } = useToast();
  const [sections, setSections] = useState<HomepageSection[]>([]);
  const [stats, setStats] = useState<StatRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/homepage");
      const json = await res.json();
      if (res.ok) {
        setSections(json.sections || []);
        setStats(json.statistics || []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const saveSection = async (section: HomepageSection) => {
    setSavingKey(section.section_key);
    try {
      const res = await fetch("/api/admin/homepage", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(section),
      });
      if (res.ok) {
        toast(`${section.section_name} saved & revalidated`, "success");
        loadData();
      } else {
        toast("Failed to save section", "error");
      }
    } finally {
      setSavingKey(null);
    }
  };

  const saveStat = async (stat: StatRow) => {
    setSavingKey(stat.id);
    try {
      const res = await fetch("/api/admin/homepage", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "statistic", ...stat }),
      });
      if (res.ok) {
        toast(`${stat.label} statistic updated`, "success");
        loadData();
      } else {
        toast("Failed to update statistic", "error");
      }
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

  const heroSection = sections.find((s) => s.section_key === "hero");
  const otherSections = sections.filter((s) => s.section_key !== "hero");

  return (
    <div className="space-y-8">
      {/* 1. Hero Section Editor */}
      {heroSection && (
        <div className="bg-white rounded-2xl border border-[#E8DDCC] p-6 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-[#E8DDCC] pb-4">
            <div>
              <h2 className="text-base font-semibold text-[#252522]">
                Hero Section Content
              </h2>
              <p className="text-xs text-[#252522]/60">
                Manage hero headlines, CTAs, and architectural imagery dynamically.
              </p>
            </div>
            <button
              onClick={() => {
                const updated = { ...heroSection, is_visible: !heroSection.is_visible };
                setSections(
                  sections.map((s) => (s.section_key === "hero" ? updated : s))
                );
                saveSection(updated);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
                heroSection.is_visible
                  ? "bg-[#777B63]/15 text-[#777B63]"
                  : "bg-[#E8DDCC] text-[#8A7158]"
              }`}
            >
              {heroSection.is_visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{heroSection.is_visible ? "Visible" : "Hidden"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">Eyebrow Text</label>
              <input
                value={heroSection.content.eyebrow || ""}
                onChange={(e) =>
                  setSections(
                    sections.map((s) =>
                      s.section_key === "hero"
                        ? { ...s, content: { ...s.content, eyebrow: e.target.value } }
                        : s
                    )
                  )
                }
                className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Main Headline</label>
              <input
                value={heroSection.content.headline || ""}
                onChange={(e) =>
                  setSections(
                    sections.map((s) =>
                      s.section_key === "hero"
                        ? { ...s, content: { ...s.content, headline: e.target.value } }
                        : s
                    )
                  )
                }
                className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Highlighted Headline</label>
              <input
                value={heroSection.content.highlightedHeadline || ""}
                onChange={(e) =>
                  setSections(
                    sections.map((s) =>
                      s.section_key === "hero"
                        ? {
                            ...s,
                            content: {
                              ...s.content,
                              highlightedHeadline: e.target.value,
                            },
                          }
                        : s
                    )
                  )
                }
                className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Sub-Headline</label>
              <input
                value={heroSection.content.subHeadline || ""}
                onChange={(e) =>
                  setSections(
                    sections.map((s) =>
                      s.section_key === "hero"
                        ? { ...s, content: { ...s.content, subHeadline: e.target.value } }
                        : s
                    )
                  )
                }
                className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Primary CTA Text</label>
              <input
                value={heroSection.content.primaryCtaText || ""}
                onChange={(e) =>
                  setSections(
                    sections.map((s) =>
                      s.section_key === "hero"
                        ? { ...s, content: { ...s.content, primaryCtaText: e.target.value } }
                        : s
                    )
                  )
                }
                className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Secondary CTA Text</label>
              <input
                value={heroSection.content.secondaryCtaText || ""}
                onChange={(e) =>
                  setSections(
                    sections.map((s) =>
                      s.section_key === "hero"
                        ? {
                            ...s,
                            content: { ...s.content, secondaryCtaText: e.target.value },
                          }
                        : s
                    )
                  )
                }
                className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block font-semibold mb-1">Hero Description</label>
            <textarea
              rows={2}
              value={heroSection.content.description || ""}
              onChange={(e) =>
                setSections(
                  sections.map((s) =>
                    s.section_key === "hero"
                      ? { ...s, content: { ...s.content, description: e.target.value } }
                      : s
                  )
                )
              }
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ImagePickerField
              label="Primary Architectural Photo"
              value={heroSection.content.primaryImage || ""}
              onChange={(url) =>
                setSections(
                  sections.map((s) =>
                    s.section_key === "hero"
                      ? { ...s, content: { ...s.content, primaryImage: url } }
                      : s
                  )
                )
              }
              category="hero"
            />
            <ImagePickerField
              label="Secondary Detail Photo"
              value={heroSection.content.secondaryImage || ""}
              onChange={(url) =>
                setSections(
                  sections.map((s) =>
                    s.section_key === "hero"
                      ? { ...s, content: { ...s.content, secondaryImage: url } }
                      : s
                  )
                )
              }
              category="hero"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => saveSection(heroSection)}
              disabled={savingKey === "hero"}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-white text-xs font-semibold"
            >
              {savingKey === "hero" ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              <span>Save Hero Content</span>
            </button>
          </div>
        </div>
      )}

      {/* 2. Website Statistics */}
      <div className="bg-white rounded-2xl border border-[#E8DDCC] p-6 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-semibold">Company Statistics</h2>
          <p className="text-xs text-[#252522]/60">
            Update verified company figures shown on the homepage.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#E8DDCC] space-y-2.5 text-xs"
            >
              <input
                value={stat.value}
                onChange={(e) =>
                  setStats(
                    stats.map((st) =>
                      st.id === stat.id ? { ...st, value: e.target.value } : st
                    )
                  )
                }
                placeholder="Value (e.g. 100+)"
                className="w-full rounded-lg bg-white border border-[#E8DDCC] px-3 py-1.5 font-semibold outline-none"
              />
              <input
                value={stat.label}
                onChange={(e) =>
                  setStats(
                    stats.map((st) =>
                      st.id === stat.id ? { ...st, label: e.target.value } : st
                    )
                  )
                }
                placeholder="Label"
                className="w-full rounded-lg bg-white border border-[#E8DDCC] px-3 py-1.5 outline-none"
              />
              <input
                value={stat.note || ""}
                onChange={(e) =>
                  setStats(
                    stats.map((st) =>
                      st.id === stat.id ? { ...st, note: e.target.value } : st
                    )
                  )
                }
                placeholder="Note"
                className="w-full rounded-lg bg-white border border-[#E8DDCC] px-3 py-1.5 text-[11px] outline-none"
              />
              <button
                onClick={() => saveStat(stat)}
                disabled={savingKey === stat.id}
                className="w-full py-2 rounded-lg bg-[#252522] hover:bg-[#8A7158] text-white font-semibold"
              >
                {savingKey === stat.id ? "Saving..." : "Update"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Other Homepage Sections (Visibility, Order & Copy) */}
      <div className="bg-white rounded-2xl border border-[#E8DDCC] p-6 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-semibold">Homepage Sections & Visibility</h2>
          <p className="text-xs text-[#252522]/60">
            Toggle section visibility, adjust display order, and edit headlines.
          </p>
        </div>

        <div className="space-y-4">
          {otherSections.map((sec) => (
            <div
              key={sec.id}
              className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#E8DDCC] space-y-3 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-sm text-[#252522]">
                    {sec.section_name}
                  </span>
                  <span className="text-[10px] font-mono text-[#8A7158]">
                    #{sec.section_key}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-1.5">
                    <span>Order:</span>
                    <input
                      type="number"
                      value={sec.sort_order}
                      onChange={(e) =>
                        setSections(
                          sections.map((s) =>
                            s.id === sec.id
                              ? { ...s, sort_order: Number(e.target.value) }
                              : s
                          )
                        )
                      }
                      className="w-16 rounded-lg bg-white border border-[#E8DDCC] px-2 py-1 text-center"
                    />
                  </label>
                  <label className="inline-flex items-center gap-1.5 font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sec.is_visible}
                      onChange={(e) =>
                        setSections(
                          sections.map((s) =>
                            s.id === sec.id ? { ...s, is_visible: e.target.checked } : s
                          )
                        )
                      }
                    />
                    <span>Visible</span>
                  </label>
                  <button
                    onClick={() => saveSection(sec)}
                    disabled={savingKey === sec.section_key}
                    className="px-3.5 py-1.5 rounded-lg bg-[#252522] text-white font-semibold"
                  >
                    {savingKey === sec.section_key ? "Saving..." : "Save"}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  value={sec.content.eyebrow || ""}
                  onChange={(e) =>
                    setSections(
                      sections.map((s) =>
                        s.id === sec.id
                          ? { ...s, content: { ...s.content, eyebrow: e.target.value } }
                          : s
                      )
                    )
                  }
                  placeholder="Eyebrow"
                  className="rounded-lg bg-white border border-[#E8DDCC] px-3 py-1.5 outline-none"
                />
                <input
                  value={sec.content.headline || ""}
                  onChange={(e) =>
                    setSections(
                      sections.map((s) =>
                        s.id === sec.id
                          ? { ...s, content: { ...s.content, headline: e.target.value } }
                          : s
                      )
                    )
                  }
                  placeholder="Headline"
                  className="rounded-lg bg-white border border-[#E8DDCC] px-3 py-1.5 outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
