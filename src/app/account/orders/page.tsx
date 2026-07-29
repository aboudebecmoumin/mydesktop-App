import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireProfile } from "@/lib/auth";
import { getMyOrders } from "@/lib/data/account";
import {
  accountLinks,
  formatCurrency,
  formatDate,
  orderStatusLabels,
} from "../shared";

export const metadata: Metadata = { title: "Orders & Invoices" };

const stages = [
  "quoted",
  "confirmed",
  "in_fabrication",
  "installing",
  "completed",
] as const;

export default async function OrdersPage() {
  const profile = await requireProfile("/account/orders");
  const orders = await getMyOrders(profile.id);

  return (
    <DashboardShell profile={profile} links={accountLinks}>
      <h2 className="border-b border-charcoal-line pb-5 text-xl text-bone">
        Orders & Invoice Tracking
      </h2>

      <div className="mt-10 space-y-8">
        {orders.map((order) => {
          const stageIndex = stages.indexOf(order.status);
          return (
            <article key={order.id} className="surface rounded-sm p-7 sm:p-9">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-display text-xl text-bone">
                    {order.reference}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-bone-muted">
                    Placed {formatDate(order.created_at)}
                  </p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-sm text-bone">
                    {formatCurrency(order.total_amount, order.currency)}
                  </p>
                  <p className="mt-2 text-xs text-bone-muted">
                    {order.balance_due > 0
                      ? `${formatCurrency(order.balance_due, order.currency)} outstanding`
                      : "Paid in full"}
                  </p>
                </div>
              </div>

              <ol className="mt-8 flex flex-wrap gap-x-3 gap-y-2">
                {stages.map((stage, index) => (
                  <li
                    key={stage}
                    className={`text-[0.6rem] uppercase tracking-[0.18em] ${
                      index <= stageIndex
                        ? "text-champagne"
                        : "text-bone-muted/60"
                    }`}
                  >
                    {orderStatusLabels[stage]}
                    {index < stages.length - 1 ? " ·" : ""}
                  </li>
                ))}
              </ol>

              <ul className="mt-8 divide-y divide-charcoal-line border-t border-charcoal-line">
                {order.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between py-4 text-sm"
                  >
                    <span className="text-bone-muted">
                      {item.name}
                      <span className="ml-2 text-xs text-bone-muted/70">
                        × {item.quantity}
                      </span>
                    </span>
                    <span className="text-bone">
                      {formatCurrency(item.amount, order.currency)}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}

        {orders.length === 0 ? (
          <p className="text-sm text-bone-muted">No orders on file yet.</p>
        ) : null}
      </div>
    </DashboardShell>
  );
}
