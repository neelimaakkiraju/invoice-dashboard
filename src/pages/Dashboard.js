import React, { useMemo, useState } from "react";
import Header from "../components/Header";
import StatsCard from "../components/StatsCard";
import IncomeChart from "../components/IncomeChart";
import InvoiceCard from "../components/InvoiceCard";
import { FiPlus, FiSearch, FiUploadCloud, FiFileText, FiClock, FiAlertCircle, FiCheckCircle } from "react-icons/fi";
import { LuClock3 } from "react-icons/lu";
import { FiDownload } from "react-icons/fi";
import CreateInvoiceDialog from "../components/CreateInvoiceDialog";
import useInvoices from "../hooks/useInvoices";
import { STATUSES, buildChartSeries } from "../data/invoices";
import { downloadCsv, invoicesToCsv } from "../utils/csv";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function Dashboard() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [range, setRange] = useState("6M");
  const [sortBy, setSortBy] = useState("due");
  const [dialogOpen, setDialogOpen] = useState(false);
  const { invoices: invoiceData, addInvoice, markPaid, reset } = useInvoices();
  const chartSeries = useMemo(() => buildChartSeries(), []);

  const totals = useMemo(() => {
    const awaited = invoiceData
      .filter((item) => item.status === "Awaited")
      .reduce((sum, item) => sum + item.amount, 0);
    const overdue = invoiceData
      .filter((item) => item.status === "Overdue")
      .reduce((sum, item) => sum + item.amount, 0);
    const paid = invoiceData
      .filter((item) => item.status === "Paid")
      .reduce((sum, item) => sum + item.amount, 0);
    const partiallyPaid = invoiceData
      .filter((item) => item.status === "Partially Paid")
      .reduce((sum, item) => sum + item.amount, 0);

    const dueSoon = invoiceData.filter((item) => {
      const days = (new Date(item.dueDate) - new Date()) / (1000 * 60 * 60 * 24);
      return days >= 0 && days <= 7 && item.status !== "Paid";
    });

    return {
      awaited,
      overdue,
      paid,
      partiallyPaid,
      awaitedCount: invoiceData.filter((item) => item.status === "Awaited")
        .length,
      overdueCount: invoiceData.filter((item) => item.status === "Overdue")
        .length,
      total: invoiceData.reduce((sum, item) => sum + item.amount, 0),
      dueSoon,
    };
  }, [invoiceData]);

  const filteredInvoices = useMemo(() => {
    return invoiceData
      .filter((invoice) => {
        const matchesStatus =
          statusFilter === "all" || invoice.status === statusFilter;
        const term = searchTerm.toLowerCase();
        const matchesSearch =
          invoice.client.toLowerCase().includes(term) ||
          invoice.id.toLowerCase().includes(term);
        return matchesStatus && matchesSearch;
      })
      .sort((a, b) =>
        sortBy === "amount"
          ? b.amount - a.amount
          : new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      );
  }, [invoiceData, statusFilter, searchTerm, sortBy]);

  const chartData = useMemo(() => {
    const months = range === "3M" ? 3 : range === "6M" ? 6 : 12;
    return chartSeries.slice(-months);
  }, [range, chartSeries]);

  /* Collection health = collected / billed for the latest month of the series. */
  const health = useMemo(() => {
    const last = chartSeries[chartSeries.length - 1];
    return Math.round((last.collected / last.billed) * 100);
  }, [chartSeries]);

  const exportCsv = () =>
    downloadCsv(`invoices-${new Date().toISOString().slice(0, 10)}.csv`, invoicesToCsv(filteredInvoices));

  const ringR = 34;
  const ringC = 2 * Math.PI * ringR;

  return (
    <div className="min-h-screen">
      <Header
        awaitedCount={totals.awaitedCount}
        overdueCount={totals.overdueCount}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 pb-16 pt-6 sm:px-6">
        <section className="grid gap-4 md:grid-cols-[2fr,1fr]">
          <div className="relative isolate animate-fade-up overflow-hidden rounded-3xl bg-gradient-to-br from-brand-400 via-brand-500 to-accent-500 p-6 text-white shadow-lift sm:p-7">
            <div aria-hidden="true" className="absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full border-[28px] border-white/5" />
            <div aria-hidden="true" className="absolute -bottom-24 right-24 -z-10 h-56 w-56 animate-drift rounded-full bg-brand-300/20 blur-2xl" />
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-200">Create a new invoice</p>
            <h2 className="mt-2 max-w-md text-2xl font-extrabold leading-tight sm:text-3xl">
              Send branded invoices in seconds
            </h2>
            <p className="mt-2 max-w-md text-sm text-white/70">
              Save templates, automate reminders, and keep clients in the loop.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDialogOpen(true)}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-800 shadow-lg transition hover:bg-brand-50 active:scale-[0.97]"
              >
                <FiPlus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                Create Invoice
              </button>
              <button
                type="button"
                disabled
                title="PDF upload isn't available in this demo"
                className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/60"
              >
                <FiUploadCloud className="h-4 w-4" />
                Upload PDF
              </button>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-medium text-white/80">
              {["Saved templates", "Auto-reminders enabled", "Smart tax detection"].map((t) => (
                <span key={t} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 backdrop-blur">{t}</span>
              ))}
            </div>
          </div>

          <div className="panel flex animate-fade-up flex-col justify-between gap-4 p-5 [animation-delay:80ms]">
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 flex-none">
                <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90" aria-hidden="true">
                  <circle cx="40" cy="40" r={ringR} fill="none" stroke="#EEF2F4" strokeWidth="8" />
                  <circle
                    cx="40"
                    cy="40"
                    r={ringR}
                    fill="none"
                    stroke="url(#ringGrad)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={ringC}
                    strokeDashoffset={ringC * (1 - health / 100)}
                    style={{ "--ring-full": ringC }}
                    className="animate-ring"
                  />
                  <defs>
                    <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#52C495" />
                      <stop offset="100%" stopColor="#4890E2" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="absolute inset-0 grid place-items-center font-display text-lg font-extrabold text-slate-900">{health}%</span>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Collection health</p>
                <h3 className="font-bold text-slate-900">On-time payouts are improving</h3>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2.5 text-xs text-slate-600">
              <span className="flex items-center gap-2">
                <LuClock3 className="text-amber-500" />
                {totals.dueSoon.length} invoices due this week
              </span>
              <span className="whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700">
                Avg. pay: 8 days
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Automated reminders • Late fees set</span>
              <button type="button" onClick={reset} className="font-semibold text-brand-700 hover:underline" title="Restore the original demo invoices">
                Reset demo data
              </button>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total invoiced"
            amount={currency.format(totals.total)}
            delta="12% MoM"
            subtitle="Includes drafts and awaited payments"
            icon={FiFileText}
            tone="bg-brand-50 text-brand-700"
            style={{ animationDelay: "120ms" }}
          />
          <StatsCard
            title="Awaiting payment"
            amount={currency.format(totals.awaited)}
            delta="5% vs last month"
            icon={FiClock}
            tone="bg-amber-50 text-amber-600"
            style={{ animationDelay: "170ms" }}
          />
          <StatsCard
            title="Overdue"
            amount={currency.format(totals.overdue)}
            delta="3% this week"
            trend="down"
            icon={FiAlertCircle}
            tone="bg-rose-50 text-rose-600"
            style={{ animationDelay: "220ms" }}
          />
          <StatsCard
            title="Collected"
            amount={currency.format(totals.paid + totals.partiallyPaid)}
            delta="8% cleared"
            icon={FiCheckCircle}
            tone="bg-emerald-50 text-emerald-600"
            style={{ animationDelay: "270ms" }}
          />
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <div className="panel animate-fade-up p-5 [animation-delay:300ms] lg:col-span-2">
            <IncomeChart data={chartData} range={range} onRangeChange={setRange} />
          </div>
          <div className="panel animate-fade-up p-5 [animation-delay:340ms]">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Reminders</h3>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500">Next 7 days</span>
            </div>
            <div className="space-y-2.5">
              {totals.dueSoon.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 px-3 py-3 text-sm transition hover:border-amber-200 hover:bg-amber-50/40"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900">{item.client}</p>
                    <p className="truncate text-xs text-slate-500">
                      {item.project} • {item.dueDate}
                    </p>
                  </div>
                  <span className="flex-none rounded-full bg-amber-100/70 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                    Due soon
                  </span>
                </div>
              ))}
              {totals.dueSoon.length === 0 && (
                <p className="text-sm text-slate-500">No invoices due in the next 7 days.</p>
              )}
            </div>
          </div>
        </section>

        <section className="panel animate-fade-up space-y-4 p-5 [animation-delay:380ms]">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Invoices</h2>
              <p className="text-xs text-slate-500">
                <span role="status" aria-live="polite">{filteredInvoices.length} invoices</span>
              </p>
            </div>
            <button
              type="button"
              onClick={exportCsv}
              disabled={filteredInvoices.length === 0}
              className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-sm transition hover:border-brand-200 hover:text-brand-700 disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
            >
              <FiDownload className="h-4 w-4" aria-hidden="true" /> Export CSV
            </button>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex w-full items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 transition focus-within:border-brand-300 focus-within:bg-white focus-within:ring-4 focus-within:ring-brand-100 lg:w-80">
              <FiSearch className="text-slate-400" />
              <input
                type="text"
                aria-label="Search invoices by client or invoice ID"
                placeholder="Search by client or invoice ID"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent text-sm focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {["all", ...STATUSES].map((status) => (
                <button
                  key={status}
                  type="button"
                  aria-pressed={statusFilter === status}
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    statusFilter === status
                      ? "bg-ink text-white shadow-sm"
                      : "bg-slate-100/80 text-slate-600 hover:bg-brand-50 hover:text-brand-700"
                  }`}
                >
                  {status === "all" ? "All" : status}
                </button>
              ))}
              <label className="sr-only" htmlFor="sort">Sort invoices</label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
              >
                <option value="due">Sort: due date</option>
                <option value="amount">Sort: amount</option>
              </select>
            </div>
          </div>

          <div className="hidden grid-cols-[minmax(0,2.2fr)_1fr_1fr_auto] gap-3 border-b border-slate-100 px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 sm:grid">
            <span>Client</span>
            <span>Due date</span>
            <span>Status</span>
            <span className="pr-11 text-right">Amount</span>
          </div>
          <div className="grid gap-1">
            {filteredInvoices.map((invoice, i) => (
              <InvoiceCard
                key={invoice.id}
                index={i}
                client={invoice.client}
                amount={invoice.amount}
                dueDate={invoice.dueDate}
                status={invoice.status}
                invoiceId={invoice.id}
                project={invoice.project}
                priority={invoice.priority}
                onMarkPaid={() => markPaid(invoice.id)}
              />
            ))}
            {filteredInvoices.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 py-10 text-center text-sm text-slate-500">
                No invoices match your filters yet.
              </div>
            )}
          </div>
        </section>
      </main>

      <CreateInvoiceDialog open={dialogOpen} onClose={() => setDialogOpen(false)} onCreate={addInvoice} />
    </div>
  );
}
