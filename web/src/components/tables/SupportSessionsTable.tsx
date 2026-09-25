"use client";

import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { sessionPriorityTone, sessionStatusTone, type SupportSession } from "@/lib/data/supportSessions";

export function SupportSessionsTable({ rows }: { rows: SupportSession[] }) {
  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[980px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="py-3 pr-3 font-medium">Session ID</th>
            <th className="py-3 pr-3 font-medium">Organization</th>
            <th className="py-3 pr-3 font-medium">Requestor</th>
            <th className="py-3 pr-3 font-medium">Issue Type</th>
            <th className="py-3 pr-3 font-medium">Assigned To</th>
            <th className="py-3 pr-3 font-medium">Priority</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="py-3 pr-3 font-medium">Last Update</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50/60">
              <td className="py-3 pr-3 font-medium text-ink-900">{row.id}</td>
              <td className="py-3 pr-3 text-slate-600">{row.organization}</td>
              <td className="py-3 pr-3 text-slate-600">{row.requestor}</td>
              <td className="py-3 pr-3 text-slate-600">{row.issueType}</td>
              <td className="py-3 pr-3 text-slate-600">{row.assignedTo}</td>
              <td className="py-3 pr-3">
                <Badge label={row.priority} tone={sessionPriorityTone[row.priority]} withDot={false} />
              </td>
              <td className="py-3 pr-3">
                <Badge label={row.status} tone={sessionStatusTone[row.status]} withDot={false} />
              </td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.lastUpdate}</td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${row.id}`}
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
