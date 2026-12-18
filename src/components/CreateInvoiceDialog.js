import React, { useEffect, useRef, useState } from "react";
import { FiX } from "react-icons/fi";
import { toISODate } from "../data/invoices";

const EMPTY = { client: "", project: "", amount: "", dueDate: "", priority: "Normal", status: "Draft" };

/** Native <dialog>: focus trapping, Esc to close and the backdrop come for free. */
export default function CreateInvoiceDialog({ open, onClose, onCreate }) {
  const ref = useRef(null);
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setForm({ ...EMPTY, dueDate: toISODate(new Date(Date.now() + 14 * 864e5)) });
      setErrors({});
      dialog.showModal?.();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.client.trim()) next.client = "Enter a client name";
    if (!(Number(form.amount) > 0)) next.amount = "Enter an amount greater than 0";
    if (!form.dueDate) next.dueDate = "Choose a due date";
    setErrors(next);
    if (Object.keys(next).length) return;
    onCreate({
      client: form.client.trim(),
      project: form.project.trim() || "Untitled project",
      amount: Math.round(Number(form.amount)),
      dueDate: form.dueDate,
      priority: form.priority,
      status: form.status,
    });
    onClose();
  };

  const input =
    "mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="create-invoice-title"
      className="w-[min(30rem,calc(100vw-2rem))] rounded-3xl p-0 shadow-2xl backdrop:bg-slate-900/50 backdrop:backdrop-blur-sm"
    >
      <form onSubmit={submit} noValidate className="space-y-4 p-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 id="create-invoice-title" className="text-xl font-semibold text-slate-900">New invoice</h2>
            <p className="text-sm text-slate-500">Saved in your browser — this is a demo.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 text-slate-500 hover:bg-slate-100">
            <FiX />
          </button>
        </div>

        <label className="block text-sm font-medium text-slate-700">
          Client
          <input className={input} value={form.client} onChange={set("client")} aria-invalid={Boolean(errors.client)} autoFocus />
          {errors.client && <span className="mt-1 block text-xs text-rose-600">{errors.client}</span>}
        </label>

        <label className="block text-sm font-medium text-slate-700">
          Project
          <input className={input} value={form.project} onChange={set("project")} />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-medium text-slate-700">
            Amount (₹)
            <input className={input} type="number" min="1" step="1" inputMode="numeric" value={form.amount} onChange={set("amount")} aria-invalid={Boolean(errors.amount)} />
            {errors.amount && <span className="mt-1 block text-xs text-rose-600">{errors.amount}</span>}
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Due date
            <input className={input} type="date" value={form.dueDate} onChange={set("dueDate")} aria-invalid={Boolean(errors.dueDate)} />
            {errors.dueDate && <span className="mt-1 block text-xs text-rose-600">{errors.dueDate}</span>}
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-medium text-slate-700">
            Priority
            <select className={input} value={form.priority} onChange={set("priority")}>
              {["Low", "Normal", "High"].map((p) => <option key={p}>{p}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Status
            <select className={input} value={form.status} onChange={set("status")}>
              {["Draft", "Awaited"].map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-purple-200">
            Cancel
          </button>
          <button type="submit" className="rounded-2xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-purple-700">
            Create invoice
          </button>
        </div>
      </form>
    </dialog>
  );
}
