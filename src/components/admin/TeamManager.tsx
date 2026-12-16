"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Plus, Edit3, Trash2, X, Loader2, ArrowUp, ArrowDown } from "lucide-react";
import { useToast } from "./ToastContext";
import ConfirmModal from "./ConfirmModal";
import ImagePickerField from "./ImagePickerField";
import {
  getCachedAdminData,
  setCachedAdminData,
  invalidateAdminCache,
} from "@/lib/cms/admin-cache";

interface TeamRow {
  id: string;
  full_name: string;
  designation: string;
  discipline: string;
  experience: string;
  location: string;
  profile_photograph: string;
  short_bio: string;
  full_biography: string;
  email: string;
  linkedin_url: string;
  display_order: number;
  is_active: boolean;
}

const EMPTY_TEAM: Omit<TeamRow, "id"> = {
  full_name: "",
  designation: "",
  discipline: "Architecture",
  experience: "10+ Years",
  location: "Perinthalmanna",
  profile_photograph: "",
  short_bio: "",
  full_biography: "",
  email: "",
  linkedin_url: "",
  display_order: 0,
  is_active: true,
};

export default function TeamManager() {
  const { toast } = useToast();
  const cached = getCachedAdminData<TeamRow[]>("team");
  const [items, setItems] = useState<TeamRow[]>(cached.data || []);
  const [loading, setLoading] = useState(!cached.data);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_TEAM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TeamRow | null>(null);

  const loadData = useCallback(async (force = false) => {
    const c = getCachedAdminData<TeamRow[]>("team");
    if (!force && c.data && !c.isStale) {
      setItems(c.data);
      setLoading(false);
      return;
    }
    if (!c.data) setLoading(true);
    try {
      const res = await fetch("/api/admin/team");
      const json = await res.json();
      if (res.ok) {
        const list = json.items || [];
        setItems(list);
        setCachedAdminData("team", list);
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
      const url = editingId ? `/api/admin/team/${editingId}` : "/api/admin/team";
      const res = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Failed to save team member", "error");
        return;
      }
      toast(editingId ? "Team profile updated" : "Team member added", "success");
      invalidateAdminCache("team");
      invalidateAdminCache("overview");
      setModalOpen(false);
      loadData(true);
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (item: TeamRow) => {
    const res = await fetch(`/api/admin/team/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active: !item.is_active }),
    });
    if (res.ok) {
      toast(!item.is_active ? "Member published" : "Member unpublished", "success");
      invalidateAdminCache("team");
      loadData(true);
    }
  };

  const reorder = async (item: TeamRow, delta: number) => {
    await fetch(`/api/admin/team/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ display_order: Math.max(0, item.display_order + delta) }),
    });
    loadData();
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/team/${deleteTarget.id}`, { method: "DELETE" });
    if (res.ok) {
      toast("Team member removed", "info");
      invalidateAdminCache("team");
      invalidateAdminCache("overview");
      setDeleteTarget(null);
      loadData(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-[#E8DDCC] shadow-xs">
        <div>
          <h2 className="text-sm font-semibold">Studio Team Directory</h2>
          <p className="text-xs text-[#252522]/60">
            Active members are displayed dynamically in the public Team section.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingId(null);
            setForm({ ...EMPTY_TEAM, display_order: items.length + 1 });
            setModalOpen(true);
          }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-white text-xs font-semibold"
        >
          <Plus className="w-4 h-4" />
          <span>Add Team Member</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#E8DDCC] shadow-xs overflow-hidden">
        {loading ? (
          <div className="py-16 flex justify-center text-[#8A7158]">
            <Loader2 className="w-6 h-6 animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="py-16 text-center text-xs text-[#252522]/60">
            No team members added yet.
          </div>
        ) : (
          <>
            {/* Mobile Stacked Cards */}
            <div className="md:hidden divide-y divide-[#E8DDCC]">
              {items.map((item) => (
                <div key={item.id} className="p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.profile_photograph}
                      alt={item.full_name}
                      className="w-12 h-12 rounded-full object-cover border border-[#E8DDCC] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-sm text-[#252522] truncate">{item.full_name}</p>
                      <p className="text-xs text-[#8A7158] truncate">{item.designation}</p>
                      <p className="text-[11px] text-[#252522]/60 truncate">
                        {item.discipline} • {item.location}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => toggleActive(item)}
                      className={`min-h-[36px] px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                        item.is_active
                          ? "bg-[#777B63]/15 text-[#777B63]"
                          : "bg-[#E8DDCC] text-[#8A7158]"
                      }`}
                    >
                      {item.is_active ? "Active" : "Hidden"}
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingId(item.id);
                          setForm(item);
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
                  <th className="py-3 px-4">Member</th>
                  <th className="py-3 px-4">Designation</th>
                  <th className="py-3 px-4">Location</th>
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
                          src={item.profile_photograph}
                          alt={item.full_name}
                          className="w-10 h-10 rounded-full object-cover border border-[#E8DDCC]"
                        />
                        <div>
                          <p className="font-semibold text-[#252522]">{item.full_name}</p>
                          <p className="text-[11px] text-[#8A7158]">{item.discipline}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">{item.designation}</td>
                    <td className="py-3 px-4">{item.location}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => toggleActive(item)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                          item.is_active
                            ? "bg-[#777B63]/15 text-[#777B63]"
                            : "bg-[#E8DDCC] text-[#8A7158]"
                        }`}
                      >
                        {item.is_active ? "Active" : "Hidden"}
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
                {editingId ? "Edit Team Member" : "Add Team Member"}
              </h3>
              <button onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Full Name *</label>
                  <input
                    required
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Designation *</label>
                  <input
                    required
                    value={form.designation}
                    onChange={(e) => setForm({ ...form, designation: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Discipline *</label>
                  <input
                    required
                    value={form.discipline}
                    onChange={(e) => setForm({ ...form, discipline: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Experience *</label>
                  <input
                    required
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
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
                  <label className="block text-xs font-semibold mb-1">Email (optional)</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
              </div>

              <ImagePickerField
                label="Profile Photograph *"
                value={form.profile_photograph}
                onChange={(url) => setForm({ ...form, profile_photograph: url })}
                category="team"
              />

              <div>
                <label className="block text-xs font-semibold mb-1">Short Bio *</label>
                <textarea
                  required
                  rows={2}
                  value={form.short_bio}
                  onChange={(e) => setForm({ ...form, short_bio: e.target.value })}
                  className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Full Biography</label>
                <textarea
                  rows={3}
                  value={form.full_biography}
                  onChange={(e) => setForm({ ...form, full_biography: e.target.value })}
                  className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">LinkedIn URL</label>
                  <input
                    type="url"
                    value={form.linkedin_url}
                    onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
                    className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 text-sm outline-none"
                  />
                </div>
                <div className="flex items-end pb-2">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold">
                    <input
                      type="checkbox"
                      checked={form.is_active}
                      onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                    />
                    <span>Active (Visible on Website)</span>
                  </label>
                </div>
              </div>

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
                  <span>Save Member</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Remove Team Member"
        description={`Delete "${deleteTarget?.full_name}" from the studio team?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
