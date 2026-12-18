import { useCallback, useEffect, useState } from "react";
import { seedInvoices } from "../data/invoices";

const KEY = "invoice-dashboard:invoices:v1";

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(parsed) && parsed.length) return parsed;
  } catch {
    /* fall through to seed data */
  }
  return seedInvoices();
}

/** Invoice state persisted to localStorage, with the two mutations the UI needs. */
export default function useInvoices() {
  const [invoices, setInvoices] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(invoices));
    } catch {
      /* storage unavailable — in-memory only */
    }
  }, [invoices]);

  const addInvoice = useCallback((invoice) => {
    setInvoices((current) => {
      const next = Math.max(1000, ...current.map((i) => Number(i.id.replace(/\D/g, "")) || 0)) + 1;
      return [{ ...invoice, id: `INV-${next}` }, ...current];
    });
  }, []);

  const markPaid = useCallback((id) => {
    setInvoices((current) => current.map((i) => (i.id === id ? { ...i, status: "Paid" } : i)));
  }, []);

  const reset = useCallback(() => setInvoices(seedInvoices()), []);

  return { invoices, addInvoice, markPaid, reset };
}
