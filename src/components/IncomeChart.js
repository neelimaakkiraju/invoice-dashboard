import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function IncomeChart({ data, range, onRangeChange }) {
  const ranges = ["3M", "6M", "12M"];

  return (
    <div className="w-full space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Income Trend</h2>
          <p className="text-sm text-slate-500">
            Monthly billables vs. collections over your selected range.
          </p>
          <div className="mt-2 flex gap-4 text-xs font-medium text-slate-500" aria-hidden="true">
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand-500" />Billed</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-accent-400" />Collected</span>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-slate-100 p-1">
          {ranges.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={range === option}
              onClick={() => onRangeChange(option)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                range === option ? "bg-white text-brand-700 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only">
        {`Billed ${data[0]?.billed?.toLocaleString("en-IN")} in ${data[0]?.month} rising to ${data[data.length - 1]?.billed?.toLocaleString("en-IN")} in ${data[data.length - 1]?.month}; collected ${data[data.length - 1]?.collected?.toLocaleString("en-IN")} in ${data[data.length - 1]?.month}.`}
      </p>
      <div className="h-72 w-full" role="img" aria-label={`Income trend chart for the last ${data.length} months`}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ left: 0, right: 0, top: 10 }}>
            <defs>
              <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2AA3AE" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#2AA3AE" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="collected" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7A97EA" stopOpacity={0.12} />
                <stop offset="100%" stopColor="#7A97EA" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" stroke="#EEF2F4" vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
            />
            <YAxis
              domain={[(min) => Math.max(0, Math.floor((min * 0.8) / 10000) * 10000), "auto"]}
              width={52}
              tickLine={false}
              axisLine={false}
              tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 14,
                borderColor: "#E2E8F0",
                boxShadow:
                  "0 10px 30px rgba(0,0,0,0.08), 0 6px 10px rgba(0,0,0,0.04)",
              }}
              formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
            />
            <Area
              type="monotone"
              dataKey="billed"
              stroke="#2AA3AE"
              strokeWidth={2.5}
              fill="url(#income)"
              animationDuration={900}
              name="Billed"
            />
            <Area
              type="monotone"
              dataKey="collected"
              stroke="#7A97EA"
              strokeWidth={2.5}
              strokeDasharray="5 4"
              fill="url(#collected)"
              animationDuration={900}
              name="Collected"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
