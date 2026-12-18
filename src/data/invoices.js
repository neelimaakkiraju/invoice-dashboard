/* Demo data. Due dates are expressed as day offsets from "today" so the demo
   always looks alive ("due this week", "overdue") instead of going stale. */

export const STATUSES = ["Awaited", "Paid", "Overdue", "Draft", "Disputed", "Partially Paid"];

const SEED = [
  { id: "INV-1042", client: "Northwind Co.", project: "Website revamp", amount: 125000, offset: 21, status: "Awaited", priority: "High" },
  { id: "INV-1041", client: "Acme Health", project: "Patient portal", amount: 94000, offset: -6, status: "Overdue", priority: "High" },
  { id: "INV-1039", client: "Globex", project: "Mobile commerce", amount: 78000, offset: -10, status: "Paid", priority: "Normal" },
  { id: "INV-1037", client: "Blue Horizon", project: "Brand rollout", amount: 52000, offset: 6, status: "Partially Paid", priority: "Normal" },
  { id: "INV-1035", client: "Volt Labs", project: "API integration", amount: 41000, offset: 12, status: "Draft", priority: "Low" },
  { id: "INV-1034", client: "Aurora Fintech", project: "Data dashboards", amount: 68500, offset: 3, status: "Awaited", priority: "High" },
  { id: "INV-1032", client: "Pine & Co.", project: "Marketing site", amount: 36000, offset: -14, status: "Paid", priority: "Low" },
  { id: "INV-1029", client: "Summit Studio", project: "Product video", amount: 27500, offset: 5, status: "Disputed", priority: "High" },
];

export const toISODate = (date) => {
  const d = new Date(date);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export function seedInvoices(today = new Date()) {
  return SEED.map(({ offset, ...invoice }) => {
    const due = new Date(today);
    due.setDate(due.getDate() + offset);
    return { ...invoice, dueDate: toISODate(due) };
  });
}

/** 12 months of billed vs collected, ending with the current month. */
export function buildChartSeries(today = new Date()) {
  const billed = [64000, 72000, 84000, 91000, 97000, 102000, 108000, 113000, 118000, 121000, 126000, 132000];
  const rate = [0.82, 0.85, 0.86, 0.88, 0.86, 0.87, 0.87, 0.88, 0.86, 0.88, 0.89, 0.9];
  return billed.map((amount, i) => {
    const d = new Date(today.getFullYear(), today.getMonth() - (billed.length - 1 - i), 1);
    return {
      month: d.toLocaleDateString("en-US", { month: "short" }),
      billed: amount,
      collected: Math.round(amount * rate[i]),
    };
  });
}
