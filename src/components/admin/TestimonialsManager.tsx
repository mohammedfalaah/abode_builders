"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Plus, Edit3, Trash2, X, Loader2, Star } from "lucide-react";
import { useToast } from "./ToastContext";
import ConfirmModal from "./ConfirmModal";
import ImagePickerField from "./ImagePickerField";
import {
  getCachedAdminData,
  setCachedAdminData,
  invalidateAdminCache,
} from "@/lib/cms/admin-cache";

interface TestimonialRow {
  id: string;
  customer_name: string;
  role_or_designation: string;
  customer_photograph: string;
  project_image: string;
  project_name: string;
  location: string;
  year: string;
  testimonial_content: string;
  full_review: string;
  rating: number;
  display_order: number;
  is_published: boolean;
}

const EMPTY_TESTIMONIAL: Omit<TestimonialRow, "id"> = {
  customer_name: "",
  role_or_designation: "",
  customer_photograph: "",
  project_image: "",
  project_name: "",
  location: "",
  year: "2024",
  testimonial_content: "",
  full_review: "",
  rating: 5,
  display_order: 0,
  is_published: true,
};

export default function TestimonialsManager() {
  const { toast } = useToast();
  const cached = getCachedAdminData<TestimonialRow[]>("testimonials");
  const [items, setItems] = useState<TestimonialRow[]>(cached.data || []);
  const [loading, setLoading] = useState(!cached.data);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_TESTIMONIAL);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TestimonialRow | null>(null);

  const loadData = useCallback(async (force = false) => {
    const c = getCachedAdminData<TestimonialRow[]>("testimonials");
    if (!force && c.data && !c.isStale) {
      setItems(c.data);
      setLoading(false);
      return;
    }
    if (!c.data) setLoading(true);
    try {
      const res = await fetch("/api/admin/testimonials");
      const json = await res.json();
      if (res.ok) {
        const list = json.items || [];
        setItems(list);
        setCachedAdminData("testimonials", list);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingId
        ? `/api/admin/testimonials/${editingId}`
        : "/api/admin/testimonials";
      const res = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Failed to save testimonial", "error");
        return;
      }
      toast(editingId ? "Testimonial updated" : "Testimonial added", "success");
      invalidateAdminCache("testimonials");
      invalidateAdminCache("overview");
      setModalOpen(false);
      loadData(true);
    } finally {
      setSaving(false);
    }
  };

  const togglePublished = async (item: TestimonialRow) => {
    const res = await fetch(`/api/admin/testimonials/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_published: !item.is_published }),
    });
    if (res.ok) {
      toast(!item.is_published ? "Testimonial approved & published" : "Unpublished", "success");
      loadData();
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/testimonials/${deleteTarget.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      toast("Testimonial deleted", "info");
      setDeleteTarget(null);
      loadData();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-[#E8DDCC] shadow-xs">
        <div>
          <h2 className="text-sm font-semibold">Client Testimonials</h2>
          <p className="text-xs text-[#252522]/60">
            Only approved &amp; published testimonials appear on the public website.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            setForm({ ...EMPTY_TESTIMONIAL, display_order: items.length + 1 });
            setModalOpen(true);
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-white text-xs font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {loading ? (
          <div className="col-span-2 py-16 flex justify-center text-[#8A7158]">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="col-span-2 bg-white rounded-2xl border border-[#E8DDCC] py-16 text-center text-xs text-[#252522]/60">
            No testimonials yet.
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-[#E8DDCC] p-6 shadow-xs flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#252522]">{item.customer_name}</p>
                    <p className="text-xs text-[#8A7158]">
                      {item.project_name} • {item.location}
                    </p>
                  </div>
                  <button
                    onClick={() => togglePublished(item)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      item.is_published
                        ? "bg-[#777B63]/15 text-[#777B63]"
                        : "bg-[#E8DDCC] text-[#8A7158]"
                    }`}
                  >
                    {item.is_published ? "Published" : "Pending"}
                  </button>
                </div>

                <div className="flex gap-1 mt-2">
                  {Array.from({ length: item.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#8A7158] text-[#8A7158]" />
                  ))}
                </div>

                <p className="mt-3 text-xs text-[#252522]/80 leading-relaxed">
                  &ldquo;{item.testimonial_content}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-[#E8DDCC] flex items-center justify-between text-xs">
                <span className="text-[#252522]/50">Order: {item.display_order}</span>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => {
                      setEditingId(item.id);
                      setForm(item);
                      setModalOpen(true);
                    }}
                    className="p-1.5 rounded-lg border border-[#E8DDCC]"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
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
          ))
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[80] bg-[#252522]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E8DDCC] shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E8DDCC] flex items-center justify-between bg-[#F8F6F1]">
              <h3 className="text-base font-semibold">
                {editingId ? "Edit Testimonial" : "Add Testimonial"}
              </h3>
              <button onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Customer Name *</label>
                  <input
                    required
                    value={form.customer_name}
                    onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Project Name *</label>
                  <input
                    required
                    value={form.project_name}
                    onChange={(e) => setForm({ ...form, project_name: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Location *</label>
                  <input
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Rating (1–5)</label>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
              </div>

              <ImagePickerField
                label="Customer Photograph (optional)"
                value={form.customer_photograph || ""}
                onChange={(url) => setForm({ ...form, customer_photograph: url })}
                category="testimonials"
              />

              <div>
                <label className="block text-xs font-semibold mb-1">Testimonial Content *</label>
                <textarea
                  required
                  rows={3}
                  value={form.testimonial_content}
                  onChange={(e) => setForm({ ...form, testimonial_content: e.target.value })}
                  className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                />
                <span>Approved &amp; Published</span>
              </label>

              <div className="pt-4 border-t border-[#E8DDCC] flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E8DDCC] text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#252522] text-white text-xs font-semibold flex items-center gap-2"
                >
                  {saving && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>Save Testimonial</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Testimonial"
        description={`Delete testimonial by "${deleteTarget?.customer_name}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
