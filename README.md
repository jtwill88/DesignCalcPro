# DesignCalcPro

**Fully integrated EPC & Design Engineering Platform** — built with Next.js 16, TypeScript, and Tailwind CSS.

## Features

| Module | Description |
|--------|-------------|
| **P&ID Editor** | Drag-and-drop, multi-user collaborative canvas with ISO 10628 / ISA S5.1 industry symbols (pump, valve, heat exchanger, vessel, compressor, instrument). Click-to-select, drag-to-move, properties panel. |
| **Process Calculations** | Line sizing (Q = A·v), fluid properties (density, viscosity, heat capacity) for Water / Natural Gas / Steam, and full Darcy-Weisbach pressure-drop calculations with Reynolds number and flow-regime classification. |
| **Process Models** | Steady-state simulation overview (SMR example) with stream table and unit-operation details — similar to Aspen Plus / HYSYS in concept. |
| **Deliverables Hub** | Automatic change-propagation suggestions from P&ID → 3D Model → Piping ISOs → Equipment List → Civil → Electrical → Instrumentation. Accept / Reject workflow. |
| **Document Control** | Permit applications, calculations, drawings, and design docs with full version history and approval status. |
| **Audit Log** | Immutable, timestamped log of every action across all modules and users. |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Architecture

```
src/
├── app/
│   ├── layout.tsx          # Root layout with sidebar nav
│   ├── page.tsx            # Project dashboard
│   ├── pid/                # P&ID editor route
│   ├── calculations/       # Process calculations route
│   ├── models/             # Process models route
│   ├── deliverables/       # Deliverables hub route
│   ├── documents/          # Document control route
│   └── audit/              # Audit log route
├── components/
│   ├── NavBar.tsx          # Sidebar navigation
│   └── PIDEditor.tsx       # Interactive P&ID canvas
└── lib/
    └── store.ts            # Shared data types & seed data
```

## Production Roadmap

- Replace in-memory store with PostgreSQL / Supabase
- Add real-time multi-user collaboration via Socket.IO or Supabase Realtime
- Integrate OAuth (Google / SAML) for enterprise SSO
- Expand calculation library (NRTL, Peng-Robinson EOS, vessel sizing, relief valve sizing)
- Full 3D model viewer integration (three.js / IFC)
- REST / GraphQL API for third-party integrations (AVEVA, SmartPlant)
