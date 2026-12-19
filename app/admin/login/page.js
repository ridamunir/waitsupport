"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [configured, setConfigured] = useState(true);

  useEffect(() => {
    fetch("/api/admin/login")
      .then((r) => r.json())
      .then((d) => setConfigured(d.configured !== false))
      .catch(() => {});
  }, []);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Sign in failed");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-sm rounded-2xl border border-[#E9E1D3] bg-white p-7 shadow-[0_8px_28px_rgba(12,45,77,0.10)]">
      <div className="mb-6 flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" width="44" height="44" className="h-11 w-11" />
        <span>
          <span className="block text-lg font-bold leading-tight text-[#0C2D4D]">
            WaitSupport
          </span>
          <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-[#0E9488]">
            Support First
          </span>
        </span>
      </div>
      <h1 className="mb-1 text-2xl font-bold text-[#0C2D4D]">Admin sign in</h1>
      <p className="mb-6 text-sm text-slate-500">
        Sign in with your admin email and password.
      </p>
      {!configured && (
        <div className="mb-4 rounded-md bg-amber-100 px-3 py-2 text-sm font-medium text-amber-900">
          Sign-in is not available right now. Please try again later.
        </div>
      )}
      {error && <div className="mb-4 rounded-md bg-red-100 px-3 py-2 text-sm text-red-800">{error}</div>}
      <form onSubmit={submit} className="space-y-4">
        <label className="block text-sm font-medium">
          Email
          <input
            type="email"
            required
            autoFocus
            autoComplete="email"
            placeholder="Your admin email"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 focus:border-[#0E9488] focus:outline-none focus:ring-2 focus:ring-[#0E9488]/30"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input
            type="password"
            required
            autoComplete="current-password"
            className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 focus:border-[#0E9488] focus:outline-none focus:ring-2 focus:ring-[#0E9488]/30"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button type="submit" disabled={loading} className="w-full rounded-xl bg-[#0E9488] py-3 text-[15px] font-semibold text-white shadow-[0_2px_10px_rgba(14,148,136,0.35)] transition hover:bg-[#0b7a70] disabled:opacity-50">
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}
