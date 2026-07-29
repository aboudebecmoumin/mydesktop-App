import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { requireAdmin } from "@/lib/auth";
import { setInquiryStatus } from "@/lib/actions/admin";
import { getInquiries } from "@/lib/data/inquiries";
import { formatDate } from "../../account/shared";
import { adminLinks } from "../shared";

export const metadata: Metadata = { title: "Inquiries" };

const statuses = ["new", "contacted", "scheduled", "won", "lost"] as const;

export default async function AdminInquiriesPage() {
  const profile = await requireAdmin("/admin/inquiries");
  const inquiries = await getInquiries();

  return (
    <DashboardShell profile={profile} links={adminLinks}>
      <h2 className="border-b border-charcoal-line pb-5 text-xl text-bone">
        Lead Inquiries
      </h2>

      <ul className="mt-10 space-y-4">
        {inquiries.map((inquiry) => (
          <li key={inquiry.id} className="surface rounded-sm p-6 sm:p-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm text-bone">
                  {inquiry.full_name}
                  <a
                    href={`tel:${inquiry.phone.replace(/\s/g, "")}`}
                    className="ml-3 text-xs text-champagne-muted hover:text-champagne"
                  >
                    {inquiry.phone}
                  </a>
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-bone-muted">
                  {formatDate(inquiry.created_at)} · {inquiry.kind} ·{" "}
                  {inquiry.location ?? "Location to confirm"} ·{" "}
                  {inquiry.language === "so" ? "Somali" : "English"}
                </p>
                {inquiry.message ? (
                  <p className="mt-4 max-w-2xl whitespace-pre-line text-sm leading-relaxed text-bone-muted">
                    {inquiry.message}
                  </p>
                ) : null}
              </div>

              <form
                action={setInquiryStatus}
                className="flex items-center gap-3"
              >
                <input type="hidden" name="id" value={inquiry.id} />
                <select
                  name="status"
                  defaultValue={inquiry.status}
                  className="field w-auto"
                  aria-label={`Status for ${inquiry.full_name}`}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="rounded-sm border border-champagne-muted/60 px-4 py-2.5 text-[0.6rem] uppercase tracking-[0.2em] text-champagne hover:bg-champagne/10"
                >
                  Update
                </button>
              </form>
            </div>
          </li>
        ))}

        {inquiries.length === 0 ? (
          <li className="text-sm text-bone-muted">No inquiries yet.</li>
        ) : null}
      </ul>
    </DashboardShell>
  );
}
