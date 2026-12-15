"use client";

import React, { useState, useEffect } from "react";
import { Loader2, Save, KeyRound, ShieldCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { changePasswordSchema } from "@/lib/validation/schemas";
import { AdminProfile } from "@/lib/auth/admin";
import { createClient, isSupabaseConfiguredClient } from "@/lib/supabase/client";
import { useToast } from "./ToastContext";
import { z } from "zod";

type PasswordForm = z.infer<typeof changePasswordSchema>;

interface AdminUserRow {
  id: string;
  email: string;
  full_name: string;
  role: "super_admin" | "editor";
  is_active: boolean;
}

export default function ProfileManager({ profile }: { profile: AdminProfile }) {
  const { toast } = useToast();
  const [fullName, setFullName] = useState(profile.full_name);
  const [phone, setPhone] = useState(profile.phone || "");
  const [savingProfile, setSavingProfile] = useState(false);
  const [admins, setAdmins] = useState<AdminUserRow[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PasswordForm>({
    resolver: zodResolver(changePasswordSchema),
  });

  useEffect(() => {
    if (profile.role === "super_admin") {
      fetch("/api/admin/profile")
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (d?.admins) setAdmins(d.admins);
        });
    }
  }, [profile.role]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ full_name: fullName, phone }),
      });
      if (res.ok) {
        toast("Profile updated", "success");
      } else {
        toast("Failed to update profile", "error");
      }
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (values: PasswordForm) => {
    if (!isSupabaseConfiguredClient()) return;
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({
      password: values.newPassword,
    });
    if (error) {
      toast(error.message, "error");
      return;
    }
    toast("Password updated successfully", "success");
    reset();
  };

  const toggleAdminRole = async (admin: AdminUserRow) => {
    const nextRole = admin.role === "super_admin" ? "editor" : "super_admin";
    const res = await fetch("/api/admin/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        targetUserId: admin.id,
        role: nextRole,
        is_active: admin.is_active,
      }),
    });
    if (res.ok) {
      toast(`Updated ${admin.email} to ${nextRole.replace("_", " ")}`, "success");
      setAdmins(
        admins.map((a) => (a.id === admin.id ? { ...a, role: nextRole } : a))
      );
    }
  };

  return (
    <div className="space-y-8 max-w-3xl">
      {/* Profile Details */}
      <form
        onSubmit={handleSaveProfile}
        className="bg-white rounded-2xl border border-[#E8DDCC] p-6 shadow-xs space-y-4 text-xs"
      >
        <h2 className="text-sm font-semibold border-b border-[#E8DDCC] pb-3">
          Admin Profile
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">Full Name</label>
            <input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Email Address</label>
            <input
              disabled
              value={profile.email}
              className="w-full rounded-xl bg-[#F8F6F1]/60 border border-[#E8DDCC] px-3.5 py-2 text-[#252522]/60"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Phone</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Assigned Role</label>
            <div className="px-3.5 py-2 rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] font-semibold uppercase text-[#8A7158]">
              {profile.role.replace("_", " ")}
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={savingProfile}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#252522] text-white font-semibold"
          >
            {savingProfile ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>Update Profile</span>
          </button>
        </div>
      </form>

      {/* Change Password */}
      <form
        id="password"
        onSubmit={handleSubmit(handleChangePassword)}
        className="bg-white rounded-2xl border border-[#E8DDCC] p-6 shadow-xs space-y-4 text-xs"
      >
        <div className="flex items-center gap-2 border-b border-[#E8DDCC] pb-3">
          <KeyRound className="w-4 h-4 text-[#8A7158]" />
          <h2 className="text-sm font-semibold">Change Password</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">New Password</label>
            <input
              type="password"
              {...register("newPassword")}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
            {errors.newPassword && (
              <p className="text-red-600 mt-1">{errors.newPassword.message}</p>
            )}
          </div>
          <div>
            <label className="block font-semibold mb-1">Confirm Password</label>
            <input
              type="password"
              {...register("confirmPassword")}
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] px-3.5 py-2 outline-none"
            />
            {errors.confirmPassword && (
              <p className="text-red-600 mt-1">{errors.confirmPassword.message}</p>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2.5 rounded-xl bg-[#252522] text-white font-semibold"
          >
            {isSubmitting ? "Updating..." : "Update Password"}
          </button>
        </div>
      </form>

      {/* Super Admin Role Access List */}
      {profile.role === "super_admin" && admins.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#E8DDCC] p-6 shadow-xs space-y-4 text-xs">
          <div className="flex items-center gap-2 border-b border-[#E8DDCC] pb-3">
            <ShieldCheck className="w-4 h-4 text-[#8A7158]" />
            <h2 className="text-sm font-semibold">Provisioned Administrators</h2>
          </div>
          <div className="divide-y divide-[#E8DDCC]">
            {admins.map((a) => (
              <div key={a.id} className="py-3 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#252522]">{a.full_name}</p>
                  <p className="text-[11px] text-[#252522]/60">{a.email}</p>
                </div>
                <button
                  onClick={() => toggleAdminRole(a)}
                  disabled={a.id === profile.id}
                  className="px-3 py-1 rounded-full bg-[#F8F6F1] border border-[#E8DDCC] text-[10px] font-bold uppercase text-[#8A7158] disabled:opacity-50"
                >
                  {a.role.replace("_", " ")}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
