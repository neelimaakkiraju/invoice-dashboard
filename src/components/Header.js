import React from "react";
import { FiBell } from "react-icons/fi";

export default function Header({ awaitedCount = 0, overdueCount = 0 }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/60 bg-[#F4F8F9]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div
            className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 font-display font-extrabold text-white lg:hidden"
            aria-hidden="true"
          >
            ₹
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">{greeting}<span className="hidden sm:inline"> · Invoices &amp; Collections</span></p>
            <h1 className="text-2xl font-extrabold text-slate-900">Dashboard</h1>
          </div>
        </div>

        <div className="flex flex-none items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-amber-100 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700 md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
            Awaiting payment: {awaitedCount}
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-rose-100 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 md:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose-500" aria-hidden="true" />
            Overdue: {overdueCount}
          </span>
          <button
            type="button"
            aria-label={`Notifications, ${overdueCount} overdue`}
            className="relative grid h-10 w-10 place-items-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-brand-200 hover:text-brand-700"
          >
            <FiBell className="h-[18px] w-[18px]" aria-hidden="true" />
            {overdueCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white ring-2 ring-white">
                {overdueCount}
              </span>
            )}
          </button>
          <img
            src="https://i.pravatar.cc/64?img=47"
            alt="Profile"
            width="40"
            height="40"
            className="h-10 w-10 rounded-2xl border-2 border-white object-cover shadow-sm"
          />
        </div>
      </div>
    </header>
  );
}
