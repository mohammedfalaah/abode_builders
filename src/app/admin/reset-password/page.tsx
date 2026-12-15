"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2, MailCheck } from "lucide-react";
import { resetPasswordSchema } from "@/lib/validation/schemas";
import { createClient, isSupabaseConfiguredClient } from "@/lib/supabase/client";
import { useToast } from "@/components/admin/ToastContext";
import { z } from "zod";

type ResetValues = z.infer<typeof resetPasswordSchema>;

export default function AdminResetPasswordPage() {
  const { toast } = useToast();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetValues>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (values: ResetValues) => {
    if (!isSupabaseConfiguredClient()) {
      toast("Supabase is not configured yet.", "error");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(values.email, {
        redirectTo: `${window.location.origin}/admin/profile`,
      });
      if (error) {
        toast(error.message, "error");
        return;
      }
      setSent(true);
      toast("Password reset link sent to your email", "success");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#252522] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#E8DDCC] shadow-xl p-8">
        <Link
          href="/admin/login"
          className="inline-flex items-center gap-1.5 text-xs text-[#8A7158] hover:text-[#252522] font-medium mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Sign In</span>
        </Link>

        <h1 className="text-2xl font-semibold text-[#252522]">
          Reset Admin Password
        </h1>
        <p className="text-xs text-[#252522]/65 mt-1.5 leading-relaxed">
          Enter your administrator email address and we will send a secure password recovery link.
        </p>

        {sent ? (
          <div className="mt-6 p-5 rounded-2xl bg-[#F8F6F1] border border-[#777B63]/40 text-center space-y-2">
            <MailCheck className="w-8 h-8 text-[#777B63] mx-auto" />
            <p className="text-sm font-semibold text-[#252522]">
              Check your inbox
            </p>
            <p className="text-xs text-[#252522]/70">
              If an administrator account matches that email, a reset link has been dispatched.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A7158] mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                {...register("email")}
                placeholder="admin@abodebuilders.com"
                className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] focus:border-[#8A7158] px-4 py-3 text-sm outline-none"
              />
              {errors.email && (
                <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full bg-[#252522] hover:bg-[#8A7158] text-[#F8F6F1] text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Send Recovery Link</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
