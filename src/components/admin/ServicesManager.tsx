"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Plus, Edit3, Trash2, X, Loader2, ArrowUp, ArrowDown } from "lucide-react";
import { useToast } from "./ToastContext";
import ConfirmModal from "./ConfirmModal";
import ImagePickerField from "./ImagePickerField";
import {
  getCachedAdminData,
  setCachedAdminData,
} from "@/lib/cms/admin-cache";

interface ServiceRow {
  id: string;
  number: string;
  name: string;
  slug: string;
  short_description: string;
  full_description: string;
  service_image: string;
  icon: string;
  features: string[];
  deliverables: string[];
  display_order: number;
  is_published: boolean;
}

const EMPTY_SERVICE: Omit<ServiceRow, "id"> = {
  number: "01",
  name: "",
  slug: "",
  short_description: "",
  full_description: "",
  service_image: "",
  icon: "Compass",
  features: [],
  deliverables: [],
  display_order: 0,
  is_published: true,
};

export default function ServicesManager() {
  const { toast } = useToast();
  const cached = getCachedAdminData<ServiceRow[]>("services");
  const [items, setItems] = useState<ServiceRow[]>(cached.data || []);
  const [loading, setLoading] = useState(!cached.data);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [featuresText, setFeaturesText] = useState("");
  const [deliverablesText, setDeliverablesText] = useState("");
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ServiceRow | null>(null);

  const loadData = useCallback(async (force = false) => {
    const c = getCachedAdminData<ServiceRow[]>("services");
    if (!force && c.data && !c.isStale) {
      setItems(c.data);
      setLoading(false);
      return;
    }
    if (!c.data) setLoading(true);
    try {
      const res = await fetch("/api/admin/services");
      const json = await res.json();
      if (res.ok) {
        const list = json.items || [];
        setItems(list);
        setCachedAdminData("services", list);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const slugify = (val: string) =>
    val.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        features: featuresText.split("\n").map((s) => s.trim()).filter(Boolean),
        deliverables: deliverablesText.split("\n").map((s) => s.trim()).filter(Boolean),
      };
      const url = editingId ? `/api/admin/services/${editingId}` : "/api/admin/services";
      const res = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Failed to save service", "error");
        return;
      }
      toast(editingId ? "Service updated" : "Service created", "success");
      setModalOpen(false);
      loadData(true);
    } finally {
      setSaving(false);
    }
  };

  const togglePublished = async (item: ServiceRow) => {
    const res = await fetch(`/api/admin/services/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_published: !item.is_published }),
    });
    if (res.ok) {
      toast(!item.is_published ? "Service published" : "Service unpublished", "success");
      loadData(true);
    }
  };

  const reorder = async (item: ServiceRow, delta: number) => {
    await fetch(`/api/admin/services/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ display_order: Math.max(0, item.display_order + delta) }),
    });
    loadData();
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/services/${deleteTarget.id}`, { method: "DELETE" });
    if (res.ok) {
      toast("Service deleted", "info");
      setDeleteTarget(null);
      loadData(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-[#E8DDCC] shadow-xs">
        <div>
          <h2 className="text-sm font-semibold">Services &amp; Capabilities</h2>
          <p className="text-xs text-[#252522]/60">
            Manage architectural, construction, and interior services displayed publicly.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            setForm({
              ...EMPTY_SERVICE,
              number: `0${items.length + 1}`,
              display_order: items.length + 1,
            });
            setFeaturesText("");
            setDeliverablesText("");
            setModalOpen(true);
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-white text-xs font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8DDCC] shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-16 flex justify-center text-[#8A7158]">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="py-16 text-center text-xs text-[#252522]/60">
            No services in database yet.
          </div>
        ) : (
          <>
            {/* Mobile Stacked Cards */}
            <div className="md:hidden divide-y divide-[#E8DDCC]">
              {items.map((item) => (
                <div key={item.id} className="p-4 space-y-3">
                  <div className="flex items-start gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.service_image}
                      alt={item.name}
                      className="w-14 h-12 rounded-xl object-cover border border-[#E8DDCC] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-sm text-[#252522] truncate">
                        {item.number} — {item.name}
                      </p>
                      <p className="text-xs text-[#252522]/70 line-clamp-2 mt-0.5">
                        {item.short_description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => togglePublished(item)}
                      className={`min-h-[36px] px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                        item.is_published
                          ? "bg-[#777B63]/15 text-[#777B63]"
                          : "bg-[#E8DDCC] text-[#8A7158]"
                      }`}
                    >
                      {item.is_published ? "Published" : "Draft"}
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setForm(item);
                          setFeaturesText((item.features || []).join("\n"));
                          setDeliverablesText((item.deliverables || []).join("\n"));
                          setModalOpen(true);
                        }}
                        className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#E8DDCC]"
                        title="Edit"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTarget(item)}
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

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8F6F1] border-b border-[#E8DDCC] text-[10px] uppercase tracking-wider text-[#8A7158] font-bold">
                  <th className="py-3 px-4">Service</th>
                  <th className="py-3 px-4">Short Description</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Order</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DDCC]">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F8F6F1]/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.service_image}
                          alt={item.name}
                          className="w-12 h-10 rounded-lg object-cover border border-[#E8DDCC]"
                        />
                        <div>
                          <p className="font-semibold text-[#252522]">
                            {item.number} — {item.name}
                          </p>
                          <p className="text-[11px] text-[#252522]/55">/{item.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 max-w-xs truncate text-[#252522]/75">
                      {item.short_description}
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => togglePublished(item)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          item.is_published
                            ? "bg-[#777B63]/15 text-[#777B63]"
                            : "bg-[#E8DDCC] text-[#8A7158]"
                        }`}
                      >
                        {item.is_published ? "Published" : "Draft"}
                      </button>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <span>{item.display_order}</span>
                        <button onClick={() => reorder(item, -1)} className="p-1 hover:bg-[#E8DDCC]/50 rounded">
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button onClick={() => reorder(item, 1)} className="p-1 hover:bg-[#E8DDCC]/50 rounded">
                          <ArrowDown className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex gap-1.5">
                        <button
                          onClick={() => {
                            setEditingId(item.id);
                            setForm(item);
                            setFeaturesText((item.features || []).join("\n"));
                            setDeliverablesText((item.deliverables || []).join("\n"));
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[80] bg-[#252522]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E8DDCC] shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E8DDCC] flex items-center justify-between bg-[#F8F6F1]">
              <h3 className="text-base font-semibold">
                {editingId ? "Edit Service" : "Add Service"}
              </h3>
              <button onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Number *</label>
                  <input
                    required
                    value={form.number}
                    onChange={(e) => setForm({ ...form, number: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Service Name *</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => {
                      const name = e.target.value;
                      setForm({ ...form, name, slug: editingId ? form.slug : slugify(name) });
                    }}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Slug *</label>
                  <input
                    required
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
              </div>

              <ImagePickerField
                label="Service Image *"
                value={form.service_image}
                onChange={(url) => setForm({ ...form, service_image: url })}
                category="services"
              />

              <div>
                <label className="block text-xs font-semibold mb-1">Short Description *</label>
                <textarea
                  required
                  rows={2}
                  value={form.short_description}
                  onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                  className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Full Description *</label>
                <textarea
                  required
                  rows={3}
                  value={form.full_description}
                  onChange={(e) => setForm({ ...form, full_description: e.target.value })}
                  className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Features (one per line)</label>
                  <textarea
                    rows={4}
                    value={featuresText}
                    onChange={(e) => setFeaturesText(e.target.value)}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-xs outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Deliverables (one per line)</label>
                  <textarea
                    rows={4}
                    value={deliverablesText}
                    onChange={(e) => setDeliverablesText(e.target.value)}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-xs outline-none"
                  />
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
                />
                <span>Published</span>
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
                  <span>Save Service</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Service"
        description={`Delete "${deleteTarget?.name}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
