"use client";
import { useState } from "react";

interface Stream {
  id: string;
  name: string;
  temp: number;  // °C
  pressure: number; // bar
  massFlow: number; // kg/h
  composition: string;
}

interface UnitOp {
  id: string;
  name: string;
  type: "mixer" | "separator" | "reactor" | "heat_exchanger" | "pump" | "compressor";
  inlets: string[];
  outlets: string[];
  duty?: number; // kW
  conversion?: number; // 0-1
}

const defaultStreams: Stream[] = [
  { id: "S1", name: "Feed", temp: 25, pressure: 1, massFlow: 1000, composition: "CH4 (90%), C2H6 (10%)" },
  { id: "S2", name: "Recycle", temp: 60, pressure: 5, massFlow: 200, composition: "CH4 (80%), H2 (20%)" },
  { id: "S3", name: "Mixed Feed", temp: 32, pressure: 5, massFlow: 1200, composition: "CH4 (88%), C2H6 (8%), H2 (4%)" },
  { id: "S4", name: "Reactor Effluent", temp: 750, pressure: 4.8, massFlow: 1200, composition: "CH4 (45%), H2 (40%), CO (15%)" },
  { id: "S5", name: "Syngas Product", temp: 40, pressure: 4.5, massFlow: 960, composition: "H2 (55%), CO (45%)" },
  { id: "S6", name: "Tail Gas", temp: 40, pressure: 4.5, massFlow: 240, composition: "CH4 (95%), trace" },
];

const defaultUnits: UnitOp[] = [
  { id: "U1", name: "MIX-101 Feed Mixer", type: "mixer", inlets: ["S1", "S2"], outlets: ["S3"] },
  { id: "U2", name: "R-101 Steam Reformer", type: "reactor", inlets: ["S3"], outlets: ["S4"], duty: 4500, conversion: 0.92 },
  { id: "U3", name: "HE-101 Cooler", type: "heat_exchanger", inlets: ["S4"], outlets: ["S4C"], duty: -2800 },
  { id: "U4", name: "SEP-101 Separator", type: "separator", inlets: ["S4C"], outlets: ["S5", "S6"] },
];

const typeColor: Record<UnitOp["type"], string> = {
  mixer: "bg-slate-100 border-slate-400",
  separator: "bg-yellow-50 border-yellow-400",
  reactor: "bg-red-50 border-red-400",
  heat_exchanger: "bg-green-50 border-green-400",
  pump: "bg-blue-50 border-blue-400",
  compressor: "bg-purple-50 border-purple-400",
};

export default function ModelsPage() {
  const [streams] = useState<Stream[]>(defaultStreams);
  const [units] = useState<UnitOp[]>(defaultUnits);
  const [selectedUnit, setSelectedUnit] = useState<UnitOp | null>(null);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-slate-800 mb-1">Process Models</h1>
      <p className="text-slate-500 mb-8">Steady-state simulation – Steam Methane Reforming (SMR) example</p>

      {/* Flow diagram */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6 overflow-x-auto">
        <h2 className="font-semibold text-slate-700 mb-4">Process Flow Diagram</h2>
        <svg viewBox="0 0 820 200" className="w-full" style={{ minWidth: 600 }}>
          {/* Streams */}
          <line x1="40" y1="80" x2="140" y2="80" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arr)" />
          <line x1="40" y1="120" x2="140" y2="120" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arr)" />
          <line x1="220" y1="100" x2="290" y2="100" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arr)" />
          <line x1="420" y1="100" x2="490" y2="100" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arr)" />
          <line x1="620" y1="80" x2="720" y2="80" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arr)" />
          <line x1="620" y1="120" x2="720" y2="120" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arr)" />
          {/* Recycle */}
          <path d="M740 80 Q780 40 780 20 Q50 20 50 60" fill="none" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="5 3" markerEnd="url(#arrY)" />
          <defs>
            <marker id="arr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L8,3 z" fill="#94a3b8" />
            </marker>
            <marker id="arrY" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
            </marker>
          </defs>
          {/* Unit ops */}
          {units.map((u, i) => {
            const x = 140 + i * 165;
            return (
              <g key={u.id} onClick={() => setSelectedUnit(u)} style={{ cursor: "pointer" }}>
                <rect x={x} y="70" width="80" height="60" rx="6"
                  fill={selectedUnit?.id === u.id ? "#bfdbfe" : "#f8fafc"}
                  stroke={selectedUnit?.id === u.id ? "#3b82f6" : "#94a3b8"}
                  strokeWidth="1.5" />
                <text x={x + 40} y="97" textAnchor="middle" fontSize="9" fill="#374151" fontWeight="bold">
                  {u.name.split(" ")[0]}
                </text>
                <text x={x + 40} y="111" textAnchor="middle" fontSize="8" fill="#6b7280">
                  {u.name.split(" ").slice(1).join(" ")}
                </text>
              </g>
            );
          })}
          {/* Stream labels */}
          <text x="90" y="75" fontSize="8" fill="#64748b">S1 Feed</text>
          <text x="90" y="135" fontSize="8" fill="#64748b">S2 Recycle</text>
          <text x="230" y="95" fontSize="8" fill="#64748b">S3</text>
          <text x="435" y="95" fontSize="8" fill="#64748b">S4</text>
          <text x="635" y="75" fontSize="8" fill="#64748b">S5 Product</text>
          <text x="635" y="135" fontSize="8" fill="#64748b">S6 Tail</text>
        </svg>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stream Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-700 mb-3">Stream Table</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="text-left py-1 pr-2">Stream</th>
                  <th className="text-right pr-2">T (°C)</th>
                  <th className="text-right pr-2">P (bar)</th>
                  <th className="text-right pr-2">Flow (kg/h)</th>
                  <th className="text-left">Composition</th>
                </tr>
              </thead>
              <tbody>
                {streams.map((s) => (
                  <tr key={s.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="py-1.5 pr-2 font-medium text-slate-700">{s.id} {s.name}</td>
                    <td className="text-right pr-2">{s.temp}</td>
                    <td className="text-right pr-2">{s.pressure}</td>
                    <td className="text-right pr-2">{s.massFlow.toLocaleString()}</td>
                    <td className="text-slate-500">{s.composition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Unit Operation Details */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <h2 className="font-semibold text-slate-700 mb-3">Unit Operation Details</h2>
          {selectedUnit ? (
            <div className="space-y-2 text-sm">
              <div className={`inline-block text-xs px-2 py-0.5 rounded border font-medium ${typeColor[selectedUnit.type]}`}>
                {selectedUnit.type.replace("_", " ").toUpperCase()}
              </div>
              <div className="text-slate-700 font-medium">{selectedUnit.name}</div>
              <div className="flex gap-3 text-xs text-slate-500">
                <span>Inlets: {selectedUnit.inlets.join(", ")}</span>
                <span>Outlets: {selectedUnit.outlets.join(", ")}</span>
              </div>
              {selectedUnit.duty !== undefined && (
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">Duty</span><span className="font-mono">{selectedUnit.duty.toLocaleString()} kW</span></div>
                </div>
              )}
              {selectedUnit.conversion !== undefined && (
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <div className="flex justify-between"><span className="text-slate-500">Conversion</span><span className="font-mono">{(selectedUnit.conversion * 100).toFixed(0)} %</span></div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-slate-400 text-sm">Click a unit operation in the flow diagram to see details.</p>
          )}

          <div className="mt-6 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-semibold text-slate-500 mb-2">UNIT OPERATIONS SUMMARY</h3>
            <div className="space-y-1">
              {units.map((u) => (
                <div key={u.id}
                  onClick={() => setSelectedUnit(u)}
                  className={`text-xs rounded px-2 py-1.5 cursor-pointer flex justify-between ${
                    selectedUnit?.id === u.id ? "bg-blue-50 text-blue-700" : "hover:bg-slate-50 text-slate-600"
                  }`}
                >
                  <span>{u.name}</span>
                  <span className="text-slate-400">{u.type}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
