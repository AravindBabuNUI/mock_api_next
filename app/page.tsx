"use client";

import { useState } from "react";

const ENDPOINTS = [
  { label: "Users", path: "/api/users" },
  { label: "User by ID (e.g. 1)", path: "/api/users/1" },
  { label: "Products", path: "/api/products" },
  { label: "Posts", path: "/api/posts" },
  { label: "Stats", path: "/api/stats" },
] as const;

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function callApi(path: string) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const res = await fetch(path);
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
      if (!res.ok) setError(`HTTP ${res.status}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed");
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f12] text-zinc-100 font-sans">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Sample API Playground
          </h1>
          <p className="mt-2 text-zinc-400">
            Try the endpoints below. Responses are delayed 2–3s to simulate a real API.
            On Vercel, use <code className="bg-zinc-800 px-1.5 py-0.5 rounded text-amber-200/90 text-sm">{"<your-url>/api/..."}</code>.
          </p>
        </header>

        <section className="mb-10">
          <h2 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-4">
            Endpoints
          </h2>
          <div className="flex flex-wrap gap-3">
            {ENDPOINTS.map(({ label, path }) => (
              <button
                key={path}
                onClick={() => callApi(path)}
                disabled={loading}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium transition-colors"
              >
                GET {path}
              </button>
            ))}
          </div>
        </section>

        <section className="border border-zinc-800 rounded-xl bg-zinc-900/50 overflow-hidden">
          <div className="px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-400">Response</span>
            {loading && (
              <span className="text-sm text-amber-400 animate-pulse">Loading… (2–3s)</span>
            )}
            {error && <span className="text-sm text-red-400">{error}</span>}
          </div>
          <pre className="p-4 text-sm text-zinc-300 overflow-auto max-h-[420px] whitespace-pre-wrap break-words font-mono">
            {result ?? (loading ? "Waiting for response…" : "Click an endpoint to see the response.")}
          </pre>
        </section>

        <footer className="mt-10 text-sm text-zinc-500">
          <p>
            <strong>GET /api/users</strong> — List users (id, name, age, gender, profession, city, state, country, phoneNo).
          </p>
          <p className="mt-1">
            <strong>GET /api/users/:id</strong> — Single user by id.
          </p>
          <p className="mt-1">
            <strong>GET /api/products</strong> — Sample products. <strong>GET /api/posts</strong> — Sample posts. <strong>GET /api/stats</strong> — Counts and last updated.
          </p>
        </footer>
      </div>
    </div>
  );
}
