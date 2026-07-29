import type { OrderStatus } from "@/lib/types";

export const accountLinks = [
  { href: "/account", label: "Overview" },
  { href: "/account/orders", label: "Orders & Invoices" },
  { href: "/account/designs", label: "Saved Designs" },
  { href: "/consultation", label: "Book A Visit" },
];

export const orderStatusLabels: Record<OrderStatus, string> = {
  quoted: "Quoted",
  confirmed: "Confirmed",
  in_fabrication: "In Fabrication",
  installing: "Installing",
  completed: "Completed",
};

export function formatCurrency(amount: number, currency: string): string {
  return `${currency} ${amount.toLocaleString(undefined, {
    maximumFractionDigits: 0,
  })}`;
}

export function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
