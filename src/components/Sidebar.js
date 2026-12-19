import React from "react";
import { FiGrid, FiFileText, FiUsers, FiPieChart, FiSettings } from "react-icons/fi";

const items = [
  { label: "Dashboard", icon: FiGrid, active: true },
  { label: "Invoices", icon: FiFileText },
  { label: "Clients", icon: FiUsers },
  { label: "Reports", icon: FiPieChart },
];

/* Decorative app rail: only Dashboard exists in this demo, so the others are disabled. */
export default function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-20 flex-none flex-col items-center gap-2 bg-ink py-6 lg:flex">
      <div
        className="mb-6 grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-300 to-brand-600 font-display text-lg font-extrabold text-ink shadow-[0_10px_24px_-10px_rgba(77,186,195,.9)]"
        aria-hidden="true"
      >
        ₹
      </div>
      <nav aria-label="Main" className="flex flex-1 flex-col items-center gap-2">
        {items.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            type="button"
            disabled={!active}
            aria-current={active ? "page" : undefined}
            title={active ? label : `${label} (not in this demo)`}
            className={`group relative grid h-11 w-11 place-items-center rounded-2xl transition ${
              active ? "bg-brand-500/15 text-brand-300" : "text-slate-500 hover:bg-white/5 hover:text-slate-300 disabled:cursor-not-allowed"
            }`}
          >
            {active && <span className="absolute -left-[18px] h-6 w-1 rounded-r-full bg-brand-400" aria-hidden="true" />}
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span className="sr-only">{label}</span>
          </button>
        ))}
      </nav>
      <button type="button" disabled title="Settings (not in this demo)" className="grid h-11 w-11 place-items-center rounded-2xl text-slate-500">
        <FiSettings className="h-5 w-5" aria-hidden="true" />
        <span className="sr-only">Settings</span>
      </button>
    </aside>
  );
}
