"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Save, Loader2, ShieldAlert } from "lucide-react";
import { useToast } from "./ToastContext";
import ImagePickerField from "./ImagePickerField";

interface SettingsRow {
  company_name: string;
  legal_name: string;
  tagline: string;
  statement: string;
  description: string;
  logo_url: string;
  favicon_url: string;
  phone: string;
  secondary_phone: string;
  whatsapp: string;
  whatsapp_message: string;
  email: string;
  office_address: string;
  google_maps_url: string;
  google_maps_embed: string;
  instagram_url: string;
  facebook_url: string;
  linkedin_url: string;
  youtube_url: string;
  footer_description: string;
  copyright_text: string;
}

export default function SettingsManager({ isSuperAdmin }: { isSuperAdmin: boolean }) {
  const { toast } = useToast();
  const [form, setForm] = useState<SettingsRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/settings");
      const json = await res.json();
      if (res.ok && json.settings) setForm(json.settings);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        toast(json.error || "Failed to save settings", "error");
        return;
      }
      toast("Website settings saved & published", "success");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !form) {
    return (
      <div className="py-20 flex justify-center text-[#8A7158]">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {!isSuperAdmin && (
        <div className="p-4 rounded-2xl bg-[#F8F6F1] border border-[#D8C3A5] flex items-center gap-3 text-xs text-[#252522]">
          <ShieldAlert className="w-5 h-5 text-[#8A7158] shrink-0" />
          <span>
            You are signed in as an <strong>Editor</strong>. Only a <strong>Super Admin</strong> can save global website settings.
          </span>
        </div>
      )}

      {/* General */}
      <div className="bg-white rounded-2xl border border-[#E8DDCC] p-6 shadow-xs space-y-4 text-xs">
        <h2 className="text-sm font-semibold border-b border-[#E8DDCC] pb-3">
          General Brand Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Company Name</label>
            <input
              value={form.company_name}
              onChange={(e) => setForm({ ...form, company_name: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Tagline</label>
            <input
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Brand Statement</label>
            <input
              value={form.statement}
              onChange={(e) => setForm({ ...form, statement: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Legal Name</label>
            <input
              value={form.legal_name}
              onChange={(e) => setForm({ ...form, legal_name: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block font-semibold mb-1">Company Description</label>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ImagePickerField
            label="Company Logo"
            value={form.logo_url}
            onChange={(url) => setForm({ ...form, logo_url: url })}
            category="general"
          />
          <ImagePickerField
            label="Favicon"
            value={form.favicon_url}
            onChange={(url) => setForm({ ...form, favicon_url: url })}
            category="general"
          />
        </div>
      </div>

      {/* Contact */}
      <div className="bg-white rounded-2xl border border-[#E8DDCC] p-6 shadow-xs space-y-4 text-xs">
        <h2 className="text-sm font-semibold border-b border-[#E8DDCC] pb-3">
          Contact &amp; Office Location
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Primary Phone Number</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Secondary Phone Number</label>
            <input
              value={form.secondary_phone}
              onChange={(e) => setForm({ ...form, secondary_phone: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">WhatsApp Number (digits with country code)</label>
            <input
              value={form.whatsapp}
              onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Email Address</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block font-semibold mb-1">Office Address</label>
          <input
            value={form.office_address}
            onChange={(e) => setForm({ ...form, office_address: e.target.value })}
            className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">Google Maps URL</label>
          <input
            value={form.google_maps_url}
            onChange={(e) => setForm({ ...form, google_maps_url: e.target.value })}
            className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
          />
        </div>
      </div>

      {/* Social & Footer */}
      <div className="bg-white rounded-2xl border border-[#E8DDCC] p-6 shadow-xs space-y-4 text-xs">
        <h2 className="text-sm font-semibold border-b border-[#E8DDCC] pb-3">
          Social Media &amp; Footer
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Instagram URL</label>
            <input
              value={form.instagram_url}
              onChange={(e) => setForm({ ...form, instagram_url: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Facebook URL</label>
            <input
              value={form.facebook_url}
              onChange={(e) => setForm({ ...form, facebook_url: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">LinkedIn URL</label>
            <input
              value={form.linkedin_url}
              onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">YouTube URL</label>
            <input
              value={form.youtube_url}
              onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block font-semibold mb-1">Footer Description</label>
          <textarea
            rows={2}
            value={form.footer_description}
            onChange={(e) => setForm({ ...form, footer_description: e.target.value })}
            className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
          />
        </div>
        <div>
          <label className="block font-semibold mb-1">Copyright Text</label>
          <input
            value={form.copyright_text}
            onChange={(e) => setForm({ ...form, copyright_text: e.target.value })}
            className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
          />
        </div>
      </div>

      {isSuperAdmin && (
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-xl bg-[#252522] hover:bg-[#8A7158] text-white text-xs font-semibold shadow-sm"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Website Settings</span>
          </button>
        </div>
      )}
    </form>
  );
}
