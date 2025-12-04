// src/pages/Login.tsx
import React, { useState, type JSX } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

const LotusSVG = () => (
  <svg width="120" height="80" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
    <g transform="translate(0,0)">
      <path d="M256 352c-66.3-96-160-160-160-160s46.7 10 96 64 64 96 64 96z" fill="#f97316" fillOpacity="1"/>
      <path d="M256 352c66.3-96 160-160 160-160s-46.7 10-96 64-64 96-64 96z" fill="#a855f7" />
      <path d="M256 192c0-44 24-80 56-80s56 36 56 80-24 80-56 80-56-36-56-80z" fill="#ef4444"/>
      <path d="M256 192c0-44-24-80-56-80s-56 36-56 80 24 80 56 80 56-36 56-80z" fill="#ec4899"/>
      <path d="M96 224c48 8 88 40 88 40S128 224 96 224z" fill="#7c3aed" opacity="0.08"/>
    </g>
  </svg>
);

export default function Login(): JSX.Element {
  const { login, loading } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    try {
      await login(email, password);
      nav("/dashboard");
    } catch (error: unknown) {
      setErr((error as { message?: string })?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* LEFT FORM */}
        <div className="p-12 md:p-16">
          <div className="flex flex-col items-start gap-6">
            <div className="flex items-center gap-6">
              <div className="rounded-full bg-white shadow-md p-2">
                <LotusSVG />
              </div>
            </div>

            <div className="w-full">
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">We are The Lotus Team</h1>
              <p className="mt-3 text-sm text-slate-500">Please login to your account</p>
            </div>

            <form onSubmit={handleSubmit} className="w-full mt-6 space-y-5">
              {err && <div className="text-sm text-red-600">{err}</div>}

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 border border-slate-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-2">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Password"
                    className="w-full px-4 py-3 border border-slate-200 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm select-none">•••</div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div />
                <Link to="#" className="text-rose-600 hover:underline">Forgot password?</Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-md text-white font-semibold shadow-md bg-linear-to-r from-rose-500 via-orange-500 to-fuchsia-600 hover:opacity-95 disabled:opacity-60"
              >
                {loading ? "Signing in..." : "LOG IN"}
              </button>
            </form>

            <div className="mt-8 w-full border-t pt-6">
              <p className="text-sm text-slate-600">Don't have an account?</p>
              <Link
                to="/register"
                className="inline-block mt-3 px-4 py-2 border-2 border-rose-300 rounded-md text-sm font-semibold text-rose-600 hover:bg-rose-50"
              >
                CREATE NEW
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT MARKETING */}
        <div className="hidden md:flex items-center justify-center p-12"
             style={{ background: "linear-gradient(90deg,#f97316 0%,#ef4444 50%,#a855f7 100%)" }}>
          <div className="max-w-md text-center text-white">
            <h2 className="text-3xl font-extrabold mb-4">We are more than just a company</h2>
            <p className="text-sm opacity-95 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
