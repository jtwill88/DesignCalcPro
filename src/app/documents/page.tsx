"use client";
import { useState } from "react";
import { documents as seed, Document } from "@/lib/store";

const catColors: Record<Document["category"], string> = {
  permit: "bg-red-100 text-red-700",
  calculation: "bg-blue-100 text-blue-700",
  design: "bg-purple-100 text-purple-700",
  drawing: "bg-green-100 text-green-700",
  application: "bg-yellow-100 text-yellow-700",
  other: "bg-slate-100 text-slate-600",
};
const statusColors: Record<Document["status"], string> = {
  draft: "bg-slate-100 text-slate-600",
  "in-review": "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  superseded: "bg-red-100 text-red-500",
};

export default function DocumentsPage() {
  const [docs] = useState<Document[]>(seed);
  const [selected, setSelected] = useState<Document | null>(null);
  const [catFilter, setCatFilter] = useState<string>("all");

  const categories = ["all", ...Array.from(new Set(docs.map((d) => d.category)))];
  const visible = catFilter === "all" ? docs : docs.filter((d) => d.category === catFilter);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-slate-800 mb-1">Document Control</h1>
      <p className="text-slate-500 mb-8">
        Permits, applications, calculations, and design drawings — all with version history and approval status.
      </p>

      <div className="flex gap-2 mb-4">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCatFilter(c)}
            className={`px-3 py-1 rounded text-sm capitalize transition-colors ${
              catFilter === c ? "bg-blue-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document list */}
        <div className="lg:col-span-2 space-y-3">
          {visible.map((doc) => (
            <div
              key={doc.id}
              onClick={() => setSelected(doc)}
              className={`bg-white rounded-xl p-4 shadow-sm border cursor-pointer hover:shadow-md transition-shadow ${
                selected?.id === doc.id ? "border-blue-400" : "border-slate-200"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="font-medium text-slate-800">{doc.name}</div>
                  <div className="flex gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${catColors[doc.category]}`}>{doc.category}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[doc.status]}`}>{doc.status}</span>
                    <span className="text-xs text-slate-400">Rev {doc.version}</span>
                  </div>
                </div>
                <div className="text-right text-xs text-slate-400">
                  <div>{doc.uploadedBy.split("@")[0]}</div>
                  <div>{new Date(doc.uploadedAt).toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          ))}
          {visible.length === 0 && (
            <div className="text-center py-12 text-slate-400">No documents in this category.</div>
          )}
        </div>

        {/* Version history panel */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-700 mb-3">Version History</h2>
          {selected ? (
            <>
              <div className="font-medium text-slate-800 text-sm mb-3">{selected.name}</div>
              <ol className="relative border-l border-slate-200 ml-2 space-y-4">
                {[...selected.revisions].reverse().map((r) => (
                  <li key={r.version} className="ml-4">
                    <div className="absolute -left-1.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-white" />
                    <div className="text-xs text-slate-400">{new Date(r.uploadedAt).toLocaleString()}</div>
                    <div className="text-sm font-medium text-slate-700">Rev {r.version}</div>
                    <div className="text-xs text-slate-500">{r.note}</div>
                    <div className="text-xs text-slate-400">{r.uploadedBy.split("@")[0]}</div>
                  </li>
                ))}
              </ol>
              <button className="mt-4 w-full text-xs bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                Upload New Revision
              </button>
            </>
          ) : (
            <p className="text-slate-400 text-sm">Select a document to view its revision history.</p>
          )}
        </div>
      </div>
    </div>
  );
}
