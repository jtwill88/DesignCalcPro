"use client";
import { useState } from "react";

// ---------- helpers ----------
function calcLineSize(flowRate: number, velocity: number) {
  // Q = A * v  => A = Q/v  =>  d = sqrt(4*A/pi)
  // flowRate in m3/h, velocity in m/s
  const q = flowRate / 3600; // m3/s
  const area = q / velocity; // m2
  const dia = Math.sqrt((4 * area) / Math.PI) * 1000; // mm
  return { area, dia };
}

function calcFluidProps(fluid: string, temp: number) {
  const props: Record<string, { density: number; viscosity: number; heatCapacity: number }> = {
    Water: {
      density: 999.7 - 0.12 * (temp - 4),
      viscosity: 0.001 * Math.exp(-0.025 * (temp - 20)),
      heatCapacity: 4186,
    },
    "Natural Gas": {
      density: 0.717 * (293 / (273 + temp)),
      viscosity: 1.1e-5,
      heatCapacity: 2220,
    },
    Steam: {
      density: 0.6 + 0.0015 * temp,
      viscosity: 1.2e-5,
      heatCapacity: 2080,
    },
  };
  return props[fluid] ?? props["Water"];
}

function calcPressureDrop(
  flowRate: number,
  diameter: number, // mm
  length: number,
  density: number,
  viscosity: number
) {
  const d = diameter / 1000; // m
  const q = flowRate / 3600; // m3/s
  const area = Math.PI * d * d / 4;
  const v = q / area;
  const Re = (density * v * d) / viscosity;
  const f = Re > 4000 ? 0.316 / Math.pow(Re, 0.25) : 64 / Re; // Darcy-Weisbach friction
  const dP = (f * length * density * v * v) / (2 * d) / 1000; // kPa
  return { v, Re, f, dP };
}

// ---------- component ----------
export default function CalculationsPage() {
  // Line sizing
  const [flowRate, setFlowRate] = useState(150);
  const [velocity, setVelocity] = useState(2.5);
  const [fluid, setFluid] = useState("Water");
  const [temp, setTemp] = useState(20);
  const [pipeLength, setPipeLength] = useState(100);
  const [pipeDia, setPipeDia] = useState(150);

  const lineResult = calcLineSize(flowRate, velocity);
  const fluidProps = calcFluidProps(fluid, temp);
  const pressureResult = calcPressureDrop(flowRate, pipeDia, pipeLength, fluidProps.density, fluidProps.viscosity);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-slate-800 mb-1">Process Calculations</h1>
      <p className="text-slate-500 mb-8">Line sizing, fluid velocity, fluid properties, and pressure drop</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Sizing */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-700 mb-4">📏 Line Sizing</h2>
          <div className="space-y-3">
            <label className="block text-sm text-slate-600">
              Flow Rate (m³/h)
              <input type="number" value={flowRate} onChange={(e) => setFlowRate(+e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded px-3 py-1.5 text-sm" />
            </label>
            <label className="block text-sm text-slate-600">
              Desired Fluid Velocity (m/s)
              <input type="number" value={velocity} step="0.1" onChange={(e) => setVelocity(+e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded px-3 py-1.5 text-sm" />
            </label>
          </div>
          <div className="mt-5 bg-blue-50 rounded-lg p-4 space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Flow Area</span><span className="font-mono font-medium">{lineResult.area.toFixed(6)} m²</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Required Diameter</span><span className="font-mono font-medium text-blue-600">{lineResult.dia.toFixed(1)} mm</span></div>
            <div className="text-xs text-slate-400 mt-2">Select next standard NPS ≥ {lineResult.dia.toFixed(0)} mm</div>
          </div>
        </div>

        {/* Fluid Properties */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
          <h2 className="text-lg font-semibold text-slate-700 mb-4">💧 Fluid Properties</h2>
          <div className="space-y-3">
            <label className="block text-sm text-slate-600">
              Fluid
              <select value={fluid} onChange={(e) => setFluid(e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded px-3 py-1.5 text-sm bg-white">
                <option>Water</option>
                <option>Natural Gas</option>
                <option>Steam</option>
              </select>
            </label>
            <label className="block text-sm text-slate-600">
              Temperature (°C)
              <input type="number" value={temp} onChange={(e) => setTemp(+e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded px-3 py-1.5 text-sm" />
            </label>
          </div>
          <div className="mt-5 bg-emerald-50 rounded-lg p-4 space-y-1 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Density</span><span className="font-mono font-medium">{fluidProps.density.toFixed(2)} kg/m³</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Dynamic Viscosity</span><span className="font-mono font-medium">{fluidProps.viscosity.toExponential(3)} Pa·s</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Heat Capacity</span><span className="font-mono font-medium">{fluidProps.heatCapacity.toLocaleString()} J/(kg·K)</span></div>
          </div>
        </div>

        {/* Pressure Drop */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-700 mb-4">📉 Pressure Drop (Darcy-Weisbach)</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <label className="block text-sm text-slate-600">
              Flow Rate (m³/h)
              <input type="number" value={flowRate} onChange={(e) => setFlowRate(+e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded px-3 py-1.5 text-sm" />
            </label>
            <label className="block text-sm text-slate-600">
              Pipe ID (mm)
              <input type="number" value={pipeDia} onChange={(e) => setPipeDia(+e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded px-3 py-1.5 text-sm" />
            </label>
            <label className="block text-sm text-slate-600">
              Pipe Length (m)
              <input type="number" value={pipeLength} onChange={(e) => setPipeLength(+e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded px-3 py-1.5 text-sm" />
            </label>
            <label className="block text-sm text-slate-600">
              Fluid
              <select value={fluid} onChange={(e) => setFluid(e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded px-3 py-1.5 text-sm bg-white">
                <option>Water</option>
                <option>Natural Gas</option>
                <option>Steam</option>
              </select>
            </label>
          </div>
          <div className="mt-5 bg-orange-50 rounded-lg p-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div><span className="text-slate-400 text-xs block">Velocity</span><span className="font-mono font-medium">{pressureResult.v.toFixed(2)} m/s</span></div>
            <div><span className="text-slate-400 text-xs block">Reynolds No.</span><span className="font-mono font-medium">{pressureResult.Re.toFixed(0)}</span></div>
            <div><span className="text-slate-400 text-xs block">Friction Factor</span><span className="font-mono font-medium">{pressureResult.f.toFixed(5)}</span></div>
            <div><span className="text-slate-400 text-xs block">Pressure Drop</span><span className="font-mono font-medium text-orange-600">{pressureResult.dP.toFixed(2)} kPa</span></div>
          </div>
          <p className="text-xs text-slate-400 mt-2">Flow regime: {pressureResult.Re < 2300 ? "Laminar" : pressureResult.Re < 4000 ? "Transitional" : "Turbulent"}</p>
        </div>
      </div>
    </div>
  );
}
