import type { Metadata } from "next";
import Link from "next/link";
import {
  DashboardShell,
  StatCard,
} from "@/components/dashboard/dashboard-shell";
import { requireProfile } from "@/lib/auth";
import {
  getMyConsultations,
  getMyOrders,
  getMySavedDesigns,
} from "@/lib/data/account";
import {
  accountLinks,
  formatCurrency,
  formatDate,
  orderStatusLabels,
} from "./shared";

export const metadata: Metadata = { title: "Client Portal" };

export default async function AccountPage() {
  const profile = await requireProfile("/account");
  const [orders, designs, consultations] = await Promise.all([
    getMyOrders(profile.id),
    getMySavedDesigns(profile.id),
    getMyConsultations(profile.id),
  ]);

  const outstanding = orders.reduce(
    (total, order) => total + order.balance_due,
    0,
  );
  const active = orders.filter((order) => order.status !== "completed").length;

  return (
    <DashboardShell profile={profile} links={accountLinks}>
      <div className="grid gap-6 sm:grid-cols-3">
        <StatCard
          label="Active Projects"
          value={String(active)}
          hint={`${orders.length} total orders`}
        />
        <StatCard
          label="Balance Due"
          value={formatCurrency(outstanding, orders[0]?.currency ?? "USD")}
          hint="Across open invoices"
        />
        <StatCard
          label="Saved Designs"
          value={String(designs.length)}
          hint={`${consultations.length} consultation requests`}
        />
      </div>

      <section className="mt-14">
        <div className="flex items-baseline justify-between border-b border-charcoal-line pb-5">
          <h2 className="text-xl text-bone">Recent Orders</h2>
          <Link
            href="/account/orders"
            className="text-[0.65rem] uppercase tracking-[0.2em] text-champagne-muted hover:text-champagne"
          >
            All Orders
          </Link>
        </div>

        <ul className="mt-8 space-y-4">
          {orders.slice(0, 3).map((order) => (
            <li
              key={order.id}
              className="surface flex flex-col gap-3 rounded-sm p-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm text-bone">{order.reference}</p>
                <p className="mt-2 text-xs text-bone-muted">
                  {formatDate(order.created_at)} ·{" "}
                  {order.items.map((item) => item.name).join(", ")}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-champagne-muted">
                  {orderStatusLabels[order.status]}
                </p>
                <p className="mt-2 text-sm text-bone">
                  {formatCurrency(order.total_amount, order.currency)}
                </p>
              </div>
            </li>
          ))}
          {orders.length === 0 ? (
            <li className="text-sm text-bone-muted">
              No orders yet — request a quote from the collection.
            </li>
          ) : null}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="border-b border-charcoal-line pb-5 text-xl text-bone">
          Consultation Status
        </h2>
        <ul className="mt-8 space-y-4">
          {consultations.slice(0, 4).map((consultation) => (
            <li
              key={consultation.id}
              className="surface flex items-center justify-between rounded-sm p-6"
            >
              <div>
                <p className="text-sm text-bone">
                  {formatDate(consultation.created_at)}
                </p>
                <p className="mt-2 text-xs text-bone-muted">
                  {consultation.location ?? "Location to confirm"}
                </p>
              </div>
              <span className="text-[0.65rem] uppercase tracking-[0.2em] text-champagne-muted">
                {consultation.status}
              </span>
            </li>
          ))}
          {consultations.length === 0 ? (
            <li className="text-sm text-bone-muted">
              No consultations booked yet.
            </li>
          ) : null}
        </ul>
      </section>
    </DashboardShell>
  );
}
