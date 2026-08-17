import Link from "next/link";
import { auditLog, deliverableSuggestions, documents, pidElements } from "@/lib/store";

const modules = [
  {
    href: "/pid",
    icon: "⚙️",
    title: "P&ID Editor",
    desc: "Collaborative, multi-user P&ID canvas with industry-standard symbols. Real-time change tracking.",
    color: "bg-blue-600",
  },
  {
    href: "/calculations",
    icon: "📐",
    title: "Process Calculations",
    desc: "Line sizing, fluid velocity, fluid properties, pressure drop, and heat-transfer calculations.",
    color: "bg-emerald-600",
  },
  {
    href: "/models",
    icon: "🔬",
    title: "Process Models",
    desc: "Steady-state and dynamic process simulation (Aspen Plus–style). Mass & energy balances.",
    color: "bg-purple-600",
  },
  {
    href: "/deliverables",
    icon: "🔗",
    title: "Deliverables Hub",
    desc: "Auto-generated change suggestions across 3D models, ISOs, equipment lists, and datasheets.",
    color: "bg-orange-500",
  },
  {
    href: "/documents",
    icon: "📁",
    title: "Document Control",
    desc: "Permits, applications, drawings, and calculations with full version history.",
    color: "bg-slate-600",
  },
  {
    href: "/audit",
    icon: "📋",
    title: "Audit Log",
    desc: "Immutable, timestamped log of every action across all modules and users.",
    color: "bg-red-600",
  },
];

const stats = [
  { label: "P&ID Elements", value: pidElements.length },
  { label: "Open Suggestions", value: deliverableSuggestions.filter((s) => s.status === "pending").length },
  { label: "Documents", value: documents.length },
  { label: "Audit Entries", value: auditLog.length },
];

export default function Dashboard() {
  const recentAudit = [...auditLog].sort((a, b) => b.timestamp.localeCompare(a.timestamp)).slice(0, 5);
  const pendingSuggestions = deliverableSuggestions.filter((s) => s.status === "pending");

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Project Dashboard</h1>
        <p className="text-slate-500 mt-1">Unit-100 Expansion · All disciplines · Rev A</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-4 shadow-sm border border-slate-200">
            <div className="text-3xl font-bold text-blue-600">{s.value}</div>
            <div className="text-sm text-slate-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
        {modules.map((m) => (
          <Link
            key={m.href}
            href={m.href}
            className="bg-white rounded-xl p-5 shadow-sm border border-slate-200 hover:shadow-md transition-shadow flex gap-4"
          >
            <div className={`${m.color} text-white rounded-lg w-12 h-12 flex items-center justify-center text-2xl flex-shrink-0`}>
              {m.icon}
            </div>
            <div>
              <div className="font-semibold text-slate-800">{m.title}</div>
              <div className="text-sm text-slate-500 mt-1">{m.desc}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h2 className="font-semibold text-slate-700 mb-3">⚠️ Pending Deliverable Suggestions</h2>
          {pendingSuggestions.length === 0 ? (
            <p className="text-slate-400 text-sm">No pending suggestions.</p>
          ) : (
            <ul className="space-y-2">
              {pendingSuggestions.map((s) => (
                <li key={s.id} className="text-sm border-l-2 border-orange-400 pl-3">
                  <span className="font-medium text-slate-700">{s.targetModule}</span>
                  <p className="text-slate-500">{s.description}</p>
                </li>
              ))}
            </ul>
          )}
          <Link href="/deliverables" className="mt-3 text-xs text-blue-500 hover:underline block">
            View all →
          </Link>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-200">
          <h2 className="font-semibold text-slate-700 mb-3">🕐 Recent Activity</h2>
          <ul className="space-y-2">
            {recentAudit.map((a) => (
              <li key={a.id} className="text-sm flex gap-3">
                <span className="text-slate-400 text-xs whitespace-nowrap">{new Date(a.timestamp).toLocaleTimeString()}</span>
                <span>
                  <span className="font-medium text-slate-700">{a.user.split("@")[0]}</span>{" "}
                  <span className="text-slate-500">{a.detail}</span>
                </span>
              </li>
            ))}
          </ul>
          <Link href="/audit" className="mt-3 text-xs text-blue-500 hover:underline block">
            View full log →
          </Link>
        </div>
      </div>
    </div>
  );
}
