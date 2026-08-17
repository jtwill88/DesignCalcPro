"use client";
import { useState, useRef, useCallback } from "react";
import { pidElements as seed, PIDElement, PIDSymbolType } from "@/lib/store";

// ---------------------------------------------------------------------------
// SVG symbol renderer
// ---------------------------------------------------------------------------
function PIDSymbol({ type, width, height }: { type: PIDSymbolType; width: number; height: number }) {
  const w = width;
  const h = height;
  switch (type) {
    case "pump":
      return (
        <svg width={w} height={h} viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="24" stroke="#1e40af" strokeWidth="2.5" fill="#dbeafe" />
          <line x1="30" y1="6" x2="12" y2="50" stroke="#1e40af" strokeWidth="2.5" />
          <line x1="30" y1="6" x2="48" y2="50" stroke="#1e40af" strokeWidth="2.5" />
          <line x1="12" y1="50" x2="48" y2="50" stroke="#1e40af" strokeWidth="2.5" />
        </svg>
      );
    case "valve":
      return (
        <svg width={w} height={h} viewBox="0 0 40 50">
          <polygon points="4,8 36,28 4,48" fill="#fef9c3" stroke="#92400e" strokeWidth="2" />
          <polygon points="36,8 4,28 36,48" fill="#fef9c3" stroke="#92400e" strokeWidth="2" />
          <line x1="20" y1="0" x2="20" y2="8" stroke="#92400e" strokeWidth="2" />
          <line x1="20" y1="48" x2="20" y2="50" stroke="#92400e" strokeWidth="2" />
        </svg>
      );
    case "heatExchanger":
      return (
        <svg width={w} height={h} viewBox="0 0 80 80">
          <rect x="4" y="20" width="72" height="40" rx="4" fill="#dcfce7" stroke="#166534" strokeWidth="2.5" />
          <line x1="0" y1="40" x2="80" y2="40" stroke="#166534" strokeWidth="1.5" strokeDasharray="4 2" />
          <path d="M18 30 Q28 40 18 50" fill="none" stroke="#166534" strokeWidth="2" />
          <path d="M34 30 Q44 40 34 50" fill="none" stroke="#166534" strokeWidth="2" />
          <path d="M50 30 Q60 40 50 50" fill="none" stroke="#166534" strokeWidth="2" />
        </svg>
      );
    case "vessel":
      return (
        <svg width={w} height={h} viewBox="0 0 70 100">
          <rect x="10" y="12" width="50" height="76" rx="4" fill="#ede9fe" stroke="#5b21b6" strokeWidth="2.5" />
          <ellipse cx="35" cy="12" rx="25" ry="8" fill="#ede9fe" stroke="#5b21b6" strokeWidth="2.5" />
          <ellipse cx="35" cy="88" rx="25" ry="8" fill="#ede9fe" stroke="#5b21b6" strokeWidth="2.5" />
          <line x1="35" y1="0" x2="35" y2="12" stroke="#5b21b6" strokeWidth="2" />
        </svg>
      );
    case "compressor":
      return (
        <svg width={w} height={h} viewBox="0 0 70 60">
          <ellipse cx="35" cy="30" rx="30" ry="24" fill="#fce7f3" stroke="#be185d" strokeWidth="2.5" />
          <line x1="5" y1="30" x2="35" y2="10" stroke="#be185d" strokeWidth="2.5" />
          <line x1="35" y1="10" x2="65" y2="30" stroke="#be185d" strokeWidth="2.5" />
          <line x1="5" y1="30" x2="65" y2="30" stroke="#be185d" strokeWidth="2.5" />
        </svg>
      );
    case "instrument":
      return (
        <svg width={w} height={h} viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="16" fill="#fafafa" stroke="#374151" strokeWidth="2" />
          <text x="20" y="25" textAnchor="middle" fontSize="10" fill="#374151" fontWeight="bold">FI</text>
        </svg>
      );
    default:
      return (
        <svg width={w} height={h} viewBox="0 0 40 40">
          <rect x="4" y="4" width="32" height="32" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
        </svg>
      );
  }
}

// ---------------------------------------------------------------------------
// Palette toolbar
// ---------------------------------------------------------------------------
const palette: { type: PIDSymbolType; label: string }[] = [
  { type: "pump", label: "Pump" },
  { type: "valve", label: "Valve" },
  { type: "heatExchanger", label: "Heat Exchanger" },
  { type: "vessel", label: "Vessel" },
  { type: "compressor", label: "Compressor" },
  { type: "instrument", label: "Instrument" },
];

// ---------------------------------------------------------------------------
// PID Editor component
// ---------------------------------------------------------------------------
let idCounter = 100;

export default function PIDEditor() {
  const [elements, setElements] = useState<PIDElement[]>(seed);
  const [selected, setSelected] = useState<string | null>(null);
  const [dragging, setDragging] = useState<{ id: string; dx: number; dy: number } | null>(null);
  const [users] = useState(["alice", "bob", "carol"]);
  const canvasRef = useRef<SVGSVGElement>(null);

  const selectedEl = elements.find((e) => e.id === selected) ?? null;

  const addElement = useCallback((type: PIDSymbolType) => {
    idCounter++;
    const newEl: PIDElement = {
      id: `${type.toUpperCase()}-${idCounter}`,
      type,
      label: `${type}-${idCounter}`,
      x: 80 + Math.random() * 400,
      y: 80 + Math.random() * 300,
      width: type === "heatExchanger" ? 80 : type === "vessel" ? 70 : 60,
      height: type === "vessel" ? 100 : type === "heatExchanger" ? 80 : 60,
      rotation: 0,
      properties: {},
      connections: [],
      createdBy: "alice@epcfirm.com",
      updatedAt: new Date().toISOString(),
    };
    setElements((prev) => [...prev, newEl]);
    setSelected(newEl.id);
  }, []);

  const deleteSelected = useCallback(() => {
    if (!selected) return;
    setElements((prev) => prev.filter((e) => e.id !== selected));
    setSelected(null);
  }, [selected]);

  const onMouseDown = useCallback(
    (e: React.MouseEvent<SVGGElement>, id: string) => {
      e.stopPropagation();
      setSelected(id);
      const el = elements.find((el) => el.id === id)!;
      const svgRect = canvasRef.current!.getBoundingClientRect();
      setDragging({ id, dx: e.clientX - svgRect.left - el.x, dy: e.clientY - svgRect.top - el.y });
    },
    [elements]
  );

  const onMouseMove = useCallback(
    (e: React.MouseEvent<SVGSVGElement>) => {
      if (!dragging) return;
      const svgRect = canvasRef.current!.getBoundingClientRect();
      const newX = e.clientX - svgRect.left - dragging.dx;
      const newY = e.clientY - svgRect.top - dragging.dy;
      setElements((prev) =>
        prev.map((el) =>
          el.id === dragging.id ? { ...el, x: Math.max(0, newX), y: Math.max(0, newY), updatedAt: new Date().toISOString() } : el
        )
      );
    },
    [dragging]
  );

  const onMouseUp = useCallback(() => setDragging(null), []);

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-slate-800">P&amp;ID Editor</h1>
          <p className="text-xs text-slate-400">Unit-100 Expansion – Rev A · ISO 10628 / ISA S5.1 symbols</p>
        </div>
        <div className="flex items-center gap-3">
          {users.map((u) => (
            <span
              key={u}
              className="text-xs bg-blue-100 text-blue-700 rounded-full px-2 py-0.5 font-medium"
            >
              ● {u}
            </span>
          ))}
          <button
            onClick={deleteSelected}
            disabled={!selected}
            className="text-xs bg-red-100 text-red-600 px-3 py-1 rounded disabled:opacity-30"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Palette */}
      <div className="bg-slate-100 border-b border-slate-200 px-4 py-2 flex gap-2 flex-wrap">
        {palette.map((p) => (
          <button
            key={p.type}
            onClick={() => addElement(p.type)}
            className="text-xs bg-white border border-slate-300 rounded px-3 py-1 hover:bg-slate-50 shadow-sm"
          >
            + {p.label}
          </button>
        ))}
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Canvas */}
        <svg
          ref={canvasRef}
          className="flex-1 bg-white cursor-crosshair"
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onClick={() => setSelected(null)}
          style={{ minHeight: 500 }}
        >
          {/* Grid */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Connections */}
          {elements.map((el) =>
            el.connections.map((cid) => {
              const target = elements.find((t) => t.id === cid);
              if (!target) return null;
              return (
                <line
                  key={`${el.id}-${cid}`}
                  x1={el.x + el.width / 2}
                  y1={el.y + el.height / 2}
                  x2={target.x + target.width / 2}
                  y2={target.y + target.height / 2}
                  stroke="#94a3b8"
                  strokeWidth="2"
                  strokeDasharray="none"
                />
              );
            })
          )}

          {/* Elements */}
          {elements.map((el) => (
            <g
              key={el.id}
              transform={`translate(${el.x},${el.y})`}
              onMouseDown={(e) => onMouseDown(e, el.id)}
              style={{ cursor: "move", userSelect: "none" }}
            >
              {selected === el.id && (
                <rect
                  x={-4}
                  y={-4}
                  width={el.width + 8}
                  height={el.height + 8}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="1.5"
                  strokeDasharray="4 2"
                  rx="3"
                />
              )}
              <foreignObject x={0} y={0} width={el.width} height={el.height}>
                <PIDSymbol type={el.type} width={el.width} height={el.height} />
              </foreignObject>
              <text
                x={el.width / 2}
                y={el.height + 14}
                textAnchor="middle"
                fontSize="10"
                fill="#374151"
                fontFamily="sans-serif"
              >
                {el.label}
              </text>
            </g>
          ))}
        </svg>

        {/* Properties Panel */}
        <aside className="w-64 bg-white border-l border-slate-200 p-4 overflow-y-auto">
          <h3 className="font-semibold text-slate-700 mb-3 text-sm">Properties</h3>
          {selectedEl ? (
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-slate-400 text-xs block">ID</span>
                <span className="font-mono text-slate-700">{selectedEl.id}</span>
              </div>
              <div>
                <span className="text-slate-400 text-xs block">Type</span>
                <span className="text-slate-700">{selectedEl.type}</span>
              </div>
              <div>
                <span className="text-slate-400 text-xs block">Label</span>
                <span className="text-slate-700">{selectedEl.label}</span>
              </div>
              <div>
                <span className="text-slate-400 text-xs block">Position</span>
                <span className="text-slate-700">x: {Math.round(selectedEl.x)}, y: {Math.round(selectedEl.y)}</span>
              </div>
              <div>
                <span className="text-slate-400 text-xs block">Created by</span>
                <span className="text-slate-700">{selectedEl.createdBy}</span>
              </div>
              <div className="border-t border-slate-100 pt-2 mt-2">
                <span className="text-slate-400 text-xs block mb-1">Process Properties</span>
                {Object.entries(selectedEl.properties).map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-slate-500">{k}</span>
                    <span className="text-slate-700 font-medium">{String(v)}</span>
                  </div>
                ))}
                {Object.keys(selectedEl.properties).length === 0 && (
                  <span className="text-slate-400 text-xs">No properties set</span>
                )}
              </div>
              <div className="border-t border-slate-100 pt-2 mt-2">
                <span className="text-slate-400 text-xs block mb-1">Connected to</span>
                {selectedEl.connections.length === 0 ? (
                  <span className="text-slate-400 text-xs">None</span>
                ) : (
                  selectedEl.connections.map((c) => (
                    <span key={c} className="block text-slate-700 text-xs">{c}</span>
                  ))
                )}
              </div>
            </div>
          ) : (
            <p className="text-slate-400 text-xs">Click an element to inspect its properties.</p>
          )}

          <div className="mt-6 border-t border-slate-100 pt-4">
            <h4 className="text-xs font-semibold text-slate-500 mb-2">LEGEND</h4>
            <div className="space-y-1 text-xs text-slate-600">
              <div>● Pump (ISO 10628)</div>
              <div>◆ Valve (ISA S5.1)</div>
              <div>▬ Heat Exchanger</div>
              <div>▭ Vessel / Tank</div>
              <div>◉ Compressor</div>
              <div>○ Instrument</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
