/**
 * In-memory store for P&ID elements, audit log, documents, and deliverable
 * change suggestions.  In production this would be backed by a database and
 * a real-time pub/sub layer (e.g. Supabase Realtime or Socket.IO).
 */

export type PIDSymbolType =
  | "pump"
  | "valve"
  | "heatExchanger"
  | "vessel"
  | "compressor"
  | "pipe"
  | "instrument"
  | "nozzle";

export interface PIDElement {
  id: string;
  type: PIDSymbolType;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  properties: Record<string, string | number>;
  connections: string[]; // ids of connected elements
  createdBy: string;
  updatedAt: string;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  user: string;
  module: string;
  action: string;
  detail: string;
}

export interface Document {
  id: string;
  name: string;
  category: "permit" | "calculation" | "design" | "drawing" | "application" | "other";
  version: number;
  status: "draft" | "in-review" | "approved" | "superseded";
  uploadedBy: string;
  uploadedAt: string;
  url: string;
  revisions: { version: number; uploadedBy: string; uploadedAt: string; note: string }[];
}

export interface DeliverableSuggestion {
  id: string;
  source: string;       // e.g. "P&ID change"
  targetModule: string; // e.g. "3D Model"
  description: string;
  status: "pending" | "accepted" | "rejected";
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Seed data
// ---------------------------------------------------------------------------

export const pidElements: PIDElement[] = [
  {
    id: "P-101",
    type: "pump",
    label: "P-101 Centrifugal Pump",
    x: 120,
    y: 200,
    width: 60,
    height: 60,
    rotation: 0,
    properties: { flowRate: 150, head: 45, fluid: "Water", efficiency: 0.75 },
    connections: ["V-101", "HE-101"],
    createdBy: "system",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "V-101",
    type: "valve",
    label: "V-101 Gate Valve",
    x: 260,
    y: 205,
    width: 40,
    height: 50,
    rotation: 0,
    properties: { type: "gate", size: "4\"", rating: "150#" },
    connections: ["P-101", "HE-101"],
    createdBy: "system",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "HE-101",
    type: "heatExchanger",
    label: "HE-101 Shell & Tube",
    x: 380,
    y: 170,
    width: 80,
    height: 80,
    rotation: 0,
    properties: { duty: 500, area: 25, shellFluid: "Water", tubeFluid: "Steam" },
    connections: ["V-101", "T-101"],
    createdBy: "system",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "T-101",
    type: "vessel",
    label: "T-101 Storage Tank",
    x: 540,
    y: 150,
    width: 70,
    height: 100,
    rotation: 0,
    properties: { volume: 5000, pressure: 15, temperature: 80, fluid: "Water" },
    connections: ["HE-101"],
    createdBy: "system",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "C-101",
    type: "compressor",
    label: "C-101 Centrifugal Compressor",
    x: 120,
    y: 380,
    width: 70,
    height: 60,
    rotation: 0,
    properties: { inletPressure: 1, outletPressure: 5, flowRate: 800, fluid: "Natural Gas" },
    connections: ["FI-101"],
    createdBy: "system",
    updatedAt: new Date().toISOString(),
  },
  {
    id: "FI-101",
    type: "instrument",
    label: "FI-101 Flow Indicator",
    x: 270,
    y: 390,
    width: 40,
    height: 40,
    rotation: 0,
    properties: { range: "0-1000 m3/h", signal: "4-20mA" },
    connections: ["C-101"],
    createdBy: "system",
    updatedAt: new Date().toISOString(),
  },
];

export const auditLog: AuditEntry[] = [
  {
    id: "a1",
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    user: "alice@epcfirm.com",
    module: "P&ID",
    action: "ADD_ELEMENT",
    detail: "Added P-101 Centrifugal Pump",
  },
  {
    id: "a2",
    timestamp: new Date(Date.now() - 2700000).toISOString(),
    user: "bob@epcfirm.com",
    module: "P&ID",
    action: "ADD_ELEMENT",
    detail: "Added HE-101 Shell & Tube Heat Exchanger",
  },
  {
    id: "a3",
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    user: "alice@epcfirm.com",
    module: "Calculations",
    action: "RUN_CALCULATION",
    detail: "Line sizing calculation for 4\" pipe at 150 m³/h",
  },
  {
    id: "a4",
    timestamp: new Date(Date.now() - 900000).toISOString(),
    user: "carol@epcfirm.com",
    module: "Documents",
    action: "UPLOAD_DOCUMENT",
    detail: "Uploaded Air Permit Application v1",
  },
];

export const documents: Document[] = [
  {
    id: "doc-001",
    name: "Air Permit Application",
    category: "permit",
    version: 2,
    status: "in-review",
    uploadedBy: "carol@epcfirm.com",
    uploadedAt: new Date(Date.now() - 900000).toISOString(),
    url: "#",
    revisions: [
      { version: 1, uploadedBy: "carol@epcfirm.com", uploadedAt: new Date(Date.now() - 1800000).toISOString(), note: "Initial submission" },
      { version: 2, uploadedBy: "carol@epcfirm.com", uploadedAt: new Date(Date.now() - 900000).toISOString(), note: "Addressed agency comments" },
    ],
  },
  {
    id: "doc-002",
    name: "Line Sizing Calculation Sheet",
    category: "calculation",
    version: 1,
    status: "approved",
    uploadedBy: "alice@epcfirm.com",
    uploadedAt: new Date(Date.now() - 3600000).toISOString(),
    url: "#",
    revisions: [
      { version: 1, uploadedBy: "alice@epcfirm.com", uploadedAt: new Date(Date.now() - 3600000).toISOString(), note: "Initial issue for review" },
    ],
  },
  {
    id: "doc-003",
    name: "P&ID – Rev A",
    category: "drawing",
    version: 1,
    status: "draft",
    uploadedBy: "bob@epcfirm.com",
    uploadedAt: new Date(Date.now() - 7200000).toISOString(),
    url: "#",
    revisions: [
      { version: 1, uploadedBy: "bob@epcfirm.com", uploadedAt: new Date(Date.now() - 7200000).toISOString(), note: "Initial draft" },
    ],
  },
];

export const deliverableSuggestions: DeliverableSuggestion[] = [
  {
    id: "ds-001",
    source: "P&ID – HE-101 relocated (x:380→420)",
    targetModule: "3D Model",
    description: "Update nozzle orientation on HE-101 shell side in 3D model to match new P&ID layout.",
    status: "pending",
    createdAt: new Date(Date.now() - 600000).toISOString(),
  },
  {
    id: "ds-002",
    source: "P&ID – V-101 added upstream of HE-101",
    targetModule: "Piping Isometric",
    description: "Insert 4\" gate valve V-101 in ISO drawing between P-101 outlet and HE-101 inlet.",
    status: "pending",
    createdAt: new Date(Date.now() - 300000).toISOString(),
  },
  {
    id: "ds-003",
    source: "P&ID – T-101 volume updated to 5000 L",
    targetModule: "Equipment List",
    description: "Update T-101 volume from 4000 L to 5000 L in Equipment List Rev 3.",
    status: "accepted",
    createdAt: new Date(Date.now() - 1200000).toISOString(),
  },
];
