"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "🏠" },
  { href: "/pid", label: "P&ID Editor", icon: "⚙️" },
  { href: "/calculations", label: "Calculations", icon: "📐" },
  { href: "/models", label: "Process Models", icon: "🔬" },
  { href: "/deliverables", label: "Deliverables", icon: "🔗" },
  { href: "/documents", label: "Documents", icon: "📁" },
  { href: "/audit", label: "Audit Log", icon: "📋" },
];

export default function NavBar() {
  const pathname = usePathname();
  return (
    <nav className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">
      <div className="px-6 py-5 border-b border-slate-700">
        <div className="text-xl font-bold text-blue-400">DesignCalcPro</div>
        <div className="text-xs text-slate-400 mt-1">EPC &amp; Design Platform</div>
      </div>
      <ul className="flex-1 py-4">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="px-6 py-4 border-t border-slate-700 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
          alice@epcfirm.com
        </div>
        <div className="mt-1">Project: Unit-100 Expansion</div>
      </div>
    </nav>
  );
}
