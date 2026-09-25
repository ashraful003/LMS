"use client";

import { MoreHorizontal } from "lucide-react";
import { OrgLogo } from "@/components/common/OrgLogo";
import { PlanBadge } from "@/components/common/PlanBadge";
import { ProgressBar } from "@/components/common/ProgressBar";
import { Toggle } from "@/components/common/Toggle";
import type { OrgSeatAllocation } from "@/lib/data/seatManagement";

export function OrgSeatAllocationTable({ rows }: { rows: OrgSeatAllocation[] }) {
  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[980px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="py-3 pr-3 font-medium">Organization</th>
            <th className="py-3 pr-3 font-medium">Plan</th>
            <th className="py-3 pr-3 font-medium">Purchased Seats</th>
            <th className="py-3 pr-3 font-medium">Active Users</th>
            <th className="py-3 pr-3 font-medium">Available Seats</th>
            <th className="py-3 pr-3 font-medium">Utilization</th>
            <th className="py-3 pr-3 font-medium">Renewal Date</th>
            <th className="py-3 pr-3 font-medium">Auto-Renew</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((org) => (
            <tr key={org.id} className="hover:bg-slate-50/60">
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2.5">
                  <OrgLogo code={org.code} name={org.name} size="sm" />
                  <span className="font-medium text-ink-900">{org.name}</span>
                </div>
              </td>
              <td className="py-3 pr-3">
                <PlanBadge plan={org.plan} />
              </td>
              <td className="py-3 pr-3 text-slate-600">{org.purchasedSeats.toLocaleString()}</td>
              <td className="py-3 pr-3 text-slate-600">{org.activeUsers.toLocaleString()}</td>
              <td className="py-3 pr-3 text-slate-600">{org.availableSeats.toLocaleString()}</td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2">
                  <ProgressBar value={org.utilization} tone="info" className="w-20" />
                  <span className="flex-none text-xs font-medium text-ink-900">{org.utilization}%</span>
                </div>
              </td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{org.renewalDate}</td>
              <td className="py-3 pr-3">
                <Toggle defaultChecked={org.autoRenew} label={`Auto-renew for ${org.name}`} />
              </td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${org.name}`}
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
