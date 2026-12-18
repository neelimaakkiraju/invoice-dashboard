import { render, screen, fireEvent, within } from "@testing-library/react";
import App from "./App";

beforeEach(() => localStorage.clear());

beforeAll(() => {
  window.ResizeObserver = window.ResizeObserver || class { observe() {} unobserve() {} disconnect() {} };
  HTMLDialogElement.prototype.showModal = HTMLDialogElement.prototype.showModal || function () { this.setAttribute("open", ""); };
  HTMLDialogElement.prototype.close = HTMLDialogElement.prototype.close || function () { this.removeAttribute("open"); };
});

test("shows the seeded invoices and filters by status", () => {
  render(<App />);
  expect(screen.getByText(/^8 invoices$/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Paid" }));
  expect(screen.getByText(/^2 invoices$/i)).toBeInTheDocument();
});

test("search narrows the list", () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/search invoices/i), { target: { value: "acme" } });
  expect(screen.getByText(/^1 invoices$/i)).toBeInTheDocument();
});

test("marking an invoice as paid updates the list", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /mark invoice INV-1041 as paid/i }));
  fireEvent.click(screen.getByRole("button", { name: "Paid" }));
  expect(screen.getByText(/^3 invoices$/i)).toBeInTheDocument();
});

test("creating an invoice adds it and validates required fields", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: /create invoice/i }));
  const dialog = document.querySelector("dialog");
  fireEvent.click(within(dialog).getByRole("button", { name: /create invoice/i }));
  expect(within(dialog).getByText(/enter a client name/i)).toBeInTheDocument();

  fireEvent.change(within(dialog).getByLabelText(/client/i), { target: { value: "Zeta Labs" } });
  fireEvent.change(within(dialog).getByLabelText(/amount/i), { target: { value: "5000" } });
  fireEvent.click(within(dialog).getByRole("button", { name: /create invoice/i }));
  expect(screen.getByText(/^9 invoices$/i)).toBeInTheDocument();
  expect(screen.getByText("Zeta Labs")).toBeInTheDocument();
});

test("income chart range buttons switch the visible months (12M must not be empty)", () => {
  render(<App />);
  const twelve = screen.getByRole("button", { name: "12M" });
  fireEvent.click(twelve);
  expect(twelve).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("img", { name: /last 12 months/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "3M" }));
  expect(screen.getByRole("img", { name: /last 3 months/i })).toBeInTheDocument();
});
