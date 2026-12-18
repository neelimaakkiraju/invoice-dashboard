/** Quote a CSV cell. Cells that start with = + - @ are prefixed with ' so a
 *  spreadsheet can't treat user-entered text as a formula (CSV injection). */
export function csvCell(value) {
  let text = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function invoicesToCsv(invoices) {
  const header = ["Invoice ID", "Client", "Project", "Amount (INR)", "Due date", "Status", "Priority"];
  const rows = invoices.map((i) => [i.id, i.client, i.project, i.amount, i.dueDate, i.status, i.priority]);
  return [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
}

export function downloadCsv(filename, csv) {
  const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
