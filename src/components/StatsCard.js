import React from "react";
import { FiArrowUpRight, FiArrowDownRight } from "react-icons/fi";

export default function StatsCard({
  title,
  amount,
  subtitle,
  delta,
  trend = "up",
  icon: Icon,
  tone = "bg-brand-50 text-brand-700",
  className = "",
  style,
}) {
  const deltaColor = trend === "up" ? "text-emerald-700 bg-emerald-50" : "text-rose-700 bg-rose-50";
  const Arrow = trend === "up" ? FiArrowUpRight : FiArrowDownRight;

  return (
    <div
      style={style}
      className={`panel group w-full animate-fade-up p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        {Icon && (
          <span className={`grid h-10 w-10 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${tone}`}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
        {delta && (
          <span className={`inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-[11px] font-semibold ${deltaColor}`}>
            <Arrow className="h-3 w-3" aria-hidden="true" />
            {delta}
          </span>
        )}
      </div>
      <p className="mt-4 text-xs font-medium text-slate-500">{title}</p>
      <h2 className="mt-1 text-2xl font-extrabold text-slate-900">{amount}</h2>
      {subtitle && <p className="mt-1 text-xs text-slate-400">{subtitle}</p>}
    </div>
  );
}
