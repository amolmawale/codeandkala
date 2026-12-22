"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, Lock, Sparkles } from "lucide-react";
import { BrandWordmark } from "@/components/BrandWordmark";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F3ED] bg-kala-pattern flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A4642] hover:text-[#B9684B] mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to website
          </Link>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="Code & कला logo"
            width={512}
            height={313}
            className="ck-logo-light h-14 w-auto object-contain mx-auto"
          />
          <BrandWordmark
            name="Code & कला"
            className="justify-center text-2xl text-[#242424] mt-3"
          />
          <h1 className="font-serif text-3xl text-[#242424] font-medium mt-2">
            Admin Portal
          </h1>
          <p className="text-xs uppercase tracking-[0.18em] text-[#B9684B] font-semibold">
            Studio Management
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          className="rounded-3xl bg-white border border-[#242424]/10 p-8 shadow-sm space-y-5"
        >
          <div className="flex items-center gap-2 text-xs text-[#4A4642] bg-[#F7F3ED] rounded-xl px-3.5 py-2.5">
            <Lock className="w-4 h-4 text-[#B9684B] shrink-0" />
            <span>Sign in with your administrator credentials.</span>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-xs text-rose-800"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="admin_email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-1.5"
            >
              Admin Email
            </label>
            <input
              id="admin_email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@codeandkala.com"
              className="w-full rounded-xl bg-[#F7F3ED]/60 border border-[#242424]/15 px-4 py-3 text-sm focus:bg-white focus:border-[#B9684B] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin_password"
              className="block text-xs font-semibold uppercase tracking-wider text-[#242424] mb-1.5"
            >
              Password
            </label>
            <input
              id="admin_password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-xl bg-[#F7F3ED]/60 border border-[#242424]/15 px-4 py-3 text-sm focus:bg-white focus:border-[#B9684B] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#242424] text-white py-3.5 text-sm font-semibold hover:bg-[#B9684B] disabled:opacity-60 transition-colors"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Signing In…
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Sign In to Dashboard
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
