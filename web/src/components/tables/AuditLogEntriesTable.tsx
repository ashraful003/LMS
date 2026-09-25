"use client";

import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { auditEntryStatusTone, auditSeverityTone, type PlatformAuditLogEntry } from "@/lib/data/platformAuditLogs";

export function AuditLogEntriesTable({ rows }: { rows: PlatformAuditLogEntry[] }) {
  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[900px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="py-3 pr-3 font-medium">Timestamp</th>
            <th className="py-3 pr-3 font-medium">User / Actor</th>
            <th className="py-3 pr-3 font-medium">Organization</th>
            <th className="py-3 pr-3 font-medium">Action</th>
            <th className="py-3 pr-3 font-medium">Category</th>
            <th className="py-3 pr-3 font-medium">IP Address</th>
            <th className="py-3 pr-3 font-medium">Severity</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50/60">
              <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.timestamp}</td>
              <td className="py-3 pr-3 font-medium text-ink-900">{row.user}</td>
              <td className="py-3 pr-3 text-slate-600">{row.organization}</td>
              <td className="py-3 pr-3 text-slate-600">{row.action}</td>
              <td className="py-3 pr-3 text-slate-600">{row.category}</td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.ipAddress}</td>
              <td className="py-3 pr-3">
                <Badge label={row.severity} tone={auditSeverityTone[row.severity]} withDot={false} />
              </td>
              <td className="py-3 pr-3">
                <Badge label={row.status} tone={auditEntryStatusTone[row.status]} withDot={false} />
              </td>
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
