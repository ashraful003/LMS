"use client";

import { MoreHorizontal, ArrowUp } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import { seatStatusTone, type DepartmentSeatAllocation } from "@/lib/data/seats";

export function SeatAllocationTable({ rows }: { rows: DepartmentSeatAllocation[] }) {
  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[980px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="py-3 pr-3 font-medium">Department</th>
            <th className="py-3 pr-3 font-medium">
              <span className="flex items-center gap-1">
                Allocated Seats
                <ArrowUp className="h-3 w-3 text-slate-400" />
              </span>
            </th>
            <th className="py-3 pr-3 font-medium">Active Learners</th>
            <th className="py-3 pr-3 font-medium">Available</th>
            <th className="py-3 pr-3 font-medium">Utilization</th>
            <th className="py-3 pr-3 font-medium">Plan Type</th>
            <th className="py-3 pr-3 font-medium">Renewal Date</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50/60">
              <td className="py-3 pr-3 font-medium text-ink-900">{row.department}</td>
              <td className="py-3 pr-3 text-slate-600">{row.allocatedSeats}</td>
              <td className="py-3 pr-3 text-slate-600">{row.activeLearners}</td>
              <td className="py-3 pr-3 text-slate-600">{row.available}</td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2">
                  <ProgressBar value={row.utilization} tone="info" className="w-20" />
                  <span className="w-9 flex-none font-medium text-ink-900">{row.utilization}%</span>
                </div>
              </td>
              <td className="py-3 pr-3 text-slate-600">{row.planType}</td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.renewalDate}</td>
              <td className="py-3 pr-3">
                <Badge label={row.status} tone={seatStatusTone[row.status]} />
              </td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${row.department}`}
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
