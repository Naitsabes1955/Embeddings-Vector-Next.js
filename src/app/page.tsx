"use client";

import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const buscar = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const res = await fetch("/api/embed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setResults(data.results);
    } catch {
      setError("No se pudo conectar con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  const getColor = (pct: number) => {
    if (pct >= 70) return { badge: "bg-green-100 text-green-800", bar: "bg-green-500" };
    if (pct >= 50) return { badge: "bg-yellow-100 text-yellow-800", bar: "bg-yellow-400" };
    return { badge: "bg-gray-100 text-gray-500", bar: "bg-gray-300" };
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-lg">

        <h1 className="text-2xl font-semibold text-gray-800 mb-1">Semantic Search</h1>
        <p className="text-sm text-gray-400 mb-6">Embeddings with Gemini AI</p>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && buscar()}
            placeholder="Write a word or a phrase..."
            className="flex-1 border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none focus:border-gray-400 text-gray-900 placeholder-gray-400"
          />
          
          <button
            onClick={buscar}
            disabled={loading}
            className="bg-gray-800 text-white text-sm px-5 py-2 rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
          >
            {loading ? "..." : "Buscar"}
          </button>
        </div>

        {error && (
          <p className="text-sm text-red-500 mb-4">{error}</p>
        )}

        <div className="flex flex-col gap-3">
          {results.map((r: { text: string; similarity: string }, i) => {
            const pct = parseFloat(r.similarity);
            const { badge, bar } = getColor(pct);
            return (
              <div key={i} className="bg-white border border-gray-100 rounded-xl p-4">
                <div className="flex justify-between items-start gap-3 mb-2">
                  <span className="text-sm text-gray-700">{r.text}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full whitespace-nowrap ${badge}`}>
                    {r.similarity}
                  </span>
                </div>
                <div className="h-1 bg-gray-100 rounded-full">
                  <div
                    className={`h-1 rounded-full ${bar}`}
                    style={{ width: r.similarity }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}