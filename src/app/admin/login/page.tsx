"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, ArrowRight, Loader2, ShieldAlert } from "lucide-react";
import { loginSchema } from "@/lib/validation/schemas";
import { isSupabaseConfiguredClient } from "@/lib/supabase/client";
import { useToast } from "@/components/admin/ToastContext";
import { z } from "zod";

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const configured = isSupabaseConfiguredClient();

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("error") === "unauthorized") {
      setAuthError(
        "Your user exists in Supabase Auth, but has no active admin row in public.profiles. Run the INSERT INTO public.profiles SQL in Supabase SQL Editor, then sign in again."
      );
    }
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    if (!configured) {
      toast("Configure Supabase environment variables in .env.local first.", "error");
      return;
    }

    setSubmitting(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();

      if (!res.ok) {
        const msg = json.error || "Unable to sign in.";
        setAuthError(msg);
        toast(msg, "error");
        return;
      }

      toast("Welcome back to Abode Builders CMS", "success");
      window.location.href = "/admin";
    } catch {
      toast("Unable to sign in. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#252522] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl border border-[#E8DDCC] shadow-xl p-8 sm:p-10">
        {/* Brand */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="relative h-10 w-40 mb-4">
            <Image
              src="/logo-dark.png"
              alt="ABODE BUILDERS"
              fill
              className="object-contain"
            />
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-[#8A7158] font-bold px-3 py-1 rounded-full bg-[#F8F6F1] border border-[#E8DDCC]">
            <Lock className="w-3 h-3" />
            Studio CMS Portal
          </span>
          <h1 className="text-2xl font-semibold text-[#252522] mt-4">
            Administrator Sign In
          </h1>
          <p className="text-xs text-[#252522]/65 mt-1">
            Authorized Abode Builders personnel only.
          </p>
        </div>

        {!configured && (
          <div className="mb-6 p-4 rounded-2xl bg-[#F8F6F1] border border-[#D8C3A5] flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[#8A7158] shrink-0 mt-0.5" />
            <div className="text-xs text-[#252522]/80 leading-relaxed">
              <strong className="block text-[#252522] mb-0.5">
                Supabase Setup Required
              </strong>
              Copy <code>.env.example</code> to <code>.env.local</code>, add your Supabase URL &amp; keys, and run <code>supabase/migrations/001_initial_schema.sql</code>.
            </div>
          </div>
        )}

        {authError && (
          <div className="mb-5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700 leading-relaxed">
            {authError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A7158] mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              {...register("email")}
              placeholder="admin@abodebuilders.com"
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] focus:border-[#8A7158] px-4 py-3 text-sm outline-none transition-colors"
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#8A7158]">
                Password
              </label>
              <Link
                href="/admin/reset-password"
                className="text-xs text-[#8A7158] hover:text-[#252522] font-medium"
              >
                Forgot password?
              </Link>
            </div>
            <input
              type="password"
              {...register("password")}
              placeholder="••••••••"
              className="w-full rounded-xl bg-[#F8F6F1] border border-[#E8DDCC] focus:border-[#8A7158] px-4 py-3 text-sm outline-none transition-colors"
            />
            {errors.password && (
              <p className="text-xs text-red-600 mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#252522] hover:bg-[#8A7158] text-[#F8F6F1] text-xs font-semibold uppercase tracking-wider transition-all shadow-md disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <>
                <span>Sign In to CMS</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[#E8DDCC] flex items-center justify-between text-xs text-[#252522]/60">
          <Link href="/" className="hover:text-[#8A7158] transition-colors">
            ← Return to Website
          </Link>
          <span>Role-Protected Access</span>
        </div>
      </div>
    </div>
  );
}
