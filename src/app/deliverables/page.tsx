"use client";
import { useState } from "react";
import { deliverableSuggestions as seed, DeliverableSuggestion } from "@/lib/store";

const moduleIcons: Record<string, string> = {
  "3D Model": "🏗️",
  "Piping Isometric": "📐",
  "Equipment List": "📋",
  "Civil / Structural": "🏛️",
  "Electrical": "⚡",
  "Instrumentation": "🎛️",
};

export default function DeliverablesPage() {
  const [suggestions, setSuggestions] = useState<DeliverableSuggestion[]>(seed);
  const [filter, setFilter] = useState<"all" | "pending" | "accepted" | "rejected">("all");

  const accept = (id: string) =>
    setSuggestions((prev) => prev.map((s) => (s.id === id ? { ...s, status: "accepted" } : s)));
  const reject = (id: string) =>
    setSuggestions((prev) => prev.map((s) => (s.id === id ? { ...s, status: "rejected" } : s)));

  const visible = suggestions.filter((s) => filter === "all" || s.status === filter);

  const counts = {
    all: suggestions.length,
    pending: suggestions.filter((s) => s.status === "pending").length,
    accepted: suggestions.filter((s) => s.status === "accepted").length,
    rejected: suggestions.filter((s) => s.status === "rejected").length,
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-slate-800 mb-1">Deliverables Hub</h1>
      <p className="text-slate-500 mb-8">
        When a change is made on the P&amp;ID, suggestions are automatically propagated to downstream
        engineering deliverables across all disciplines.
      </p>

      {/* How it works */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-8">
        <h2 className="font-semibold text-blue-800 mb-2">🔗 Change Propagation Flow</h2>
        <div className="flex flex-wrap items-center gap-2 text-sm text-blue-700">
          {["P&ID Change", "→", "3D Model", "→", "Piping ISOs", "→", "Equipment List", "→", "Civil/Structural", "→", "Electrical", "→", "Instrumentation"].map(
            (s, i) => (
              <span key={i} className={s === "→" ? "text-blue-400" : "bg-blue-100 px-2 py-0.5 rounded font-medium"}>
                {s}
              </span>
            )
          )}
        </div>
        <p className="text-xs text-blue-600 mt-2">
          Each accepted suggestion triggers a review task in the target discipline. All actions are logged for full traceability.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-4">
        {(["all", "pending", "accepted", "rejected"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded text-sm font-medium capitalize transition-colors ${
              filter === f ? "bg-blue-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {f} ({counts[f]})
          </button>
        ))}
      </div>

      {/* Suggestion cards */}
      <div className="space-y-3">
        {visible.map((s) => (
          <div
            key={s.id}
            className={`bg-white rounded-xl p-5 shadow-sm border flex items-start gap-4 ${
              s.status === "pending"
                ? "border-orange-200"
                : s.status === "accepted"
                ? "border-green-200"
                : "border-slate-200 opacity-60"
            }`}
          >
            <div className="text-3xl">{moduleIcons[s.targetModule] ?? "📄"}</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold text-slate-700">{s.targetModule}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    s.status === "pending"
                      ? "bg-orange-100 text-orange-700"
                      : s.status === "accepted"
                      ? "bg-green-100 text-green-700"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {s.status}
                </span>
              </div>
              <p className="text-sm text-slate-700 mb-1">{s.description}</p>
              <p className="text-xs text-slate-400">
                Source: {s.source} · {new Date(s.createdAt).toLocaleString()}
              </p>
            </div>
            {s.status === "pending" && (
              <div className="flex gap-2">
                <button
                  onClick={() => accept(s.id)}
                  className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                >
                  Accept
                </button>
                <button
                  onClick={() => reject(s.id)}
                  className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200"
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        ))}
        {visible.length === 0 && (
          <div className="text-center py-12 text-slate-400">No suggestions for this filter.</div>
        )}
      </div>
    </div>
  );
}
