# Invoice Dashboard

A freelancer-style invoicing dashboard: track what you've billed, what's been collected, and what's due next.
Everything runs in the browser — there is no backend, and your data is stored in `localStorage`.

**Live demo:** https://dashboard-invoice2.netlify.app

![Invoice dashboard](docs/screenshot.png)

## Features

- **Invoice list** with status filters (Paid, Pending, Overdue, Draft, …), search by client / invoice id, and sorting by due date, amount or client.
- **Create invoice** in an accessible modal (native `<dialog>`) with validation. New invoices persist across reloads.
- **Mark as paid** straight from a card — totals, collection health and reminders update immediately.
- **Export CSV** of the currently filtered list. Cells that start with `=`, `+`, `-` or `@` are escaped to prevent spreadsheet formula injection.
- **Income trend chart** (Recharts) with 3M / 6M / 12M ranges and a screen-reader summary.
- **Reminders** are computed from real due dates (unpaid invoices due within 7 days).
- **Reset demo data** restores the seed invoices at any time.

Seed data is generated relative to today's date, so the demo always looks current.

## Tech stack

| Layer    | Technology                                    |
| -------- | --------------------------------------------- |
| Framework| React 19 (Create React App)                   |
| Styling  | Tailwind CSS 3                                |
| Charts   | Recharts 3                                    |
| Storage  | `localStorage` (key `invoice-dashboard:invoices:v1`) |
| Tests    | Jest + React Testing Library                  |

## Getting started

```bash
npm install
npm start          # http://localhost:3000
npm test           # unit + UI tests
npm run build      # production build in ./build
```

## Project structure

```
src/
  components/   InvoiceCard, IncomeChart, CreateInvoiceDialog, …
  data/         seed invoices + chart series
  hooks/        useInvoices (state + persistence)
  pages/        Dashboard
  utils/        csv export helpers (with tests)
```

## Notes

- "Upload PDF" is intentionally disabled — it is a placeholder for a future backend integration.
- This is a demo: there is no authentication and no data leaves your browser.
