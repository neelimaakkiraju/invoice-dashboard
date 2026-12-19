import React from "react";
import { CgBell } from "react-icons/cg";
import { LuPencil } from "react-icons/lu";
import { FiCheckCircle } from "react-icons/fi";

const statusStyles = {
  Paid: ["bg-emerald-50 text-emerald-700", "bg-emerald-500"],
  "Partially Paid": ["bg-accent-50 text-accent-700", "bg-accent-500"],
  Awaited: ["bg-amber-50 text-amber-700", "bg-amber-400"],
  Overdue: ["bg-rose-50 text-rose-700", "bg-rose-500"],
  Disputed: ["bg-orange-50 text-orange-700", "bg-orange-500"],
  Draft: ["bg-slate-100 text-slate-600", "bg-slate-400"],
};

const avatarTones = [
  "from-brand-100 to-brand-200 text-brand-800",
  "from-accent-100 to-accent-200 text-accent-700",
  "from-amber-50 to-amber-100 text-amber-800",
  "from-rose-50 to-rose-100 text-rose-700",
  "from-emerald-50 to-emerald-100 text-emerald-800",
];

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function InvoiceCard({ client, amount, dueDate, status, invoiceId, project, priority, onMarkPaid, index = 0 }) {
  const showBell = status === "Overdue" || status === "Awaited";
  const showPencil = status === "Draft";
  const [pill, dot] = statusStyles[status] || ["bg-brand-50 text-brand-700", "bg-brand-500"];
  const formattedAmount = typeof amount === "number" ? amount.toLocaleString("en-IN") : amount;
  const initials = client.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const tone = avatarTones[client.length % avatarTones.length];

  return (
    <div
      style={{ animationDelay: `${Math.min(index, 10) * 40}ms` }}
      className="group grid animate-fade-up items-center gap-3 rounded-2xl border border-transparent px-3 py-3 transition hover:border-slate-200 hover:bg-slate-50/70 sm:grid-cols-[minmax(0,2.2fr)_1fr_1fr_auto]"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className={`grid h-10 w-10 flex-none place-items-center rounded-2xl bg-gradient-to-br text-xs font-bold ${tone}`} aria-hidden="true">
          {initials}
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-sans text-sm font-semibold tracking-normal text-slate-900">{client}</h3>
            <span className="text-[11px] font-medium text-slate-400">{invoiceId}</span>
          </div>
          {project && <p className="truncate text-xs text-slate-500">{project}</p>}
        </div>
      </div>

      <div className="text-xs text-slate-500">
        <span className="sm:hidden">Due </span>
        <span className="font-medium text-slate-700">{formatDate(dueDate)}</span>
        {priority && <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">{priority} priority</span>}
      </div>

      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${pill}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
          {status}
        </span>
        {showBell && <CgBell className="h-4 w-4 text-slate-400" aria-label="Reminder scheduled" role="img" />}
        {showPencil && <LuPencil className="h-4 w-4 text-slate-400" aria-label="Draft" role="img" />}
      </div>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <span className="font-display text-base font-bold text-slate-900">₹{formattedAmount}</span>
        {status !== "Paid" && status !== "Draft" && onMarkPaid ? (
          <button
            type="button"
            onClick={onMarkPaid}
            aria-label={`Mark invoice ${invoiceId} as paid`}
            title="Mark as paid"
            className="grid h-8 w-8 place-items-center rounded-full text-slate-400 transition hover:bg-emerald-50 hover:text-emerald-600"
          >
            <FiCheckCircle className="h-[18px] w-[18px]" aria-hidden="true" />
          </button>
        ) : (
          <span className="h-8 w-8" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
