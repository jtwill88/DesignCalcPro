import { auditLog } from "@/lib/store";

const moduleColors: Record<string, string> = {
  "P&ID": "bg-blue-100 text-blue-700",
  Calculations: "bg-emerald-100 text-emerald-700",
  Documents: "bg-slate-100 text-slate-700",
  Deliverables: "bg-orange-100 text-orange-700",
  Models: "bg-purple-100 text-purple-700",
};

export default function AuditPage() {
  const sorted = [...auditLog].sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-slate-800 mb-1">Audit Log</h1>
      <p className="text-slate-500 mb-8">
        Immutable, timestamped record of every action performed across all modules and users.
      </p>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-slate-600">Timestamp</th>
              <th className="text-left px-4 py-3 font-medium text-slate-600">User</th>
              <th className="text-left px-4 py-3 font-medium text-slate-600">Module</th>
              <th className="text-left px-4 py-3 font-medium text-slate-600">Action</th>
              <th className="text-left px-4 py-3 font-medium text-slate-600">Detail</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((entry) => (
              <tr key={entry.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-400 font-mono text-xs whitespace-nowrap">
                  {new Date(entry.timestamp).toISOString().replace("T", " ").slice(0, 19)}
                </td>
                <td className="px-4 py-3 text-slate-700">{entry.user.split("@")[0]}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${moduleColors[entry.module] ?? "bg-slate-100 text-slate-600"}`}>
                    {entry.module}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{entry.action}</td>
                <td className="px-4 py-3 text-slate-600">{entry.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
