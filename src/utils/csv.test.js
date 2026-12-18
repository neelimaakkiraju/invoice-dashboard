import { csvCell, invoicesToCsv } from "./csv";

test("quotes cells containing commas, quotes and newlines", () => {
  expect(csvCell("Pine & Co., Ltd")).toBe('"Pine & Co., Ltd"');
  expect(csvCell('say "hi"')).toBe('"say ""hi"""');
});

test("neutralises spreadsheet formulas", () => {
  expect(csvCell("=HYPERLINK(\"http://x\")")).toBe("\"'=HYPERLINK(\"\"http://x\"\")\"");
  expect(csvCell("+1")).toBe("'+1");
});

test("builds a header and one row per invoice", () => {
  const csv = invoicesToCsv([
    { id: "INV-1", client: "Acme", project: "Site", amount: 1000, dueDate: "2026-01-01", status: "Paid", priority: "Low" },
  ]);
  expect(csv.split("\r\n")).toEqual([
    "Invoice ID,Client,Project,Amount (INR),Due date,Status,Priority",
    "INV-1,Acme,Site,1000,2026-01-01,Paid,Low",
  ]);
});
