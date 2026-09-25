"use client";

import { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { OrgLogo } from "@/components/common/OrgLogo";
import { PlanBadge } from "@/components/common/PlanBadge";
import { Badge } from "@/components/common/Badge";
import { cn } from "@/lib/utils";
import { paymentStatusTone, renewalStatusTone, type OrgBillingRow } from "@/lib/data/platformBilling";

export function OrganizationBillingTable({ rows }: { rows: OrgBillingRow[] }) {
  const [selected, setSelected] = useState<string[]>([]);
  const allSelected = selected.length === rows.length;

  function toggleAll() {
    setSelected(allSelected ? [] : rows.map((r) => r.id));
  }

  function toggleRow(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]));
  }

  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[980px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="w-10 py-3 pr-2">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleAll}
                className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                aria-label="Select all organizations"
              />
            </th>
            <th className="py-3 pr-3 font-medium">Organization</th>
            <th className="py-3 pr-3 font-medium">Plan</th>
            <th className="py-3 pr-3 font-medium">Billing Cycle</th>
            <th className="py-3 pr-3 font-medium">Amount</th>
            <th className="py-3 pr-3 font-medium">Payment Status</th>
            <th className="py-3 pr-3 font-medium">Next Invoice Date</th>
            <th className="py-3 pr-3 font-medium">Renewal Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => (
            <tr key={row.id} className={cn("hover:bg-slate-50/60", selected.includes(row.id) && "bg-brand-50/40")}>
              <td className="py-3 pr-2">
                <input
                  type="checkbox"
                  checked={selected.includes(row.id)}
                  onChange={() => toggleRow(row.id)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  aria-label={`Select ${row.name}`}
                />
              </td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2.5">
                  <OrgLogo code={row.code} name={row.name} size="sm" />
                  <span className="font-medium text-ink-900">{row.name}</span>
                </div>
              </td>
              <td className="py-3 pr-3">
                <PlanBadge plan={row.plan} />
              </td>
              <td className="py-3 pr-3 text-slate-600">{row.billingCycle}</td>
              <td className="py-3 pr-3 font-medium text-ink-900">${row.amount.toLocaleString()}</td>
              <td className="py-3 pr-3">
                <Badge label={row.paymentStatus} tone={paymentStatusTone[row.paymentStatus]} />
              </td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.nextInvoiceDate}</td>
              <td className="py-3 pr-3">
                <Badge label={row.renewalStatus} tone={renewalStatusTone[row.renewalStatus]} />
              </td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${row.name}`}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
