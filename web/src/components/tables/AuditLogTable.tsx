"use client";

import { useState } from "react";
import { ArrowDown, MoreHorizontal } from "lucide-react";
import { Avatar } from "@/components/common/Avatar";
import { Badge } from "@/components/common/Badge";
import { severityTone, auditStatusTone, type AuditLogEntry } from "@/lib/data/audit";

export function AuditLogTable({ rows }: { rows: AuditLogEntry[] }) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const allSelected = selected.size > 0 && selected.size === rows.length;

  function toggleAll() {
    setSelected(allSelected ? new Set() : new Set(rows.map((r) => r.id)));
  }

  function toggleOne(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[1180px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="w-10 py-3">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleAll}
                className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
            </th>
            <th className="py-3 pr-3 font-medium">
              <span className="flex items-center gap-1">
                Timestamp
                <ArrowDown className="h-3 w-3 text-slate-400" />
              </span>
            </th>
            <th className="py-3 pr-3 font-medium">User</th>
            <th className="py-3 pr-3 font-medium">Department</th>
            <th className="py-3 pr-3 font-medium">Module</th>
            <th className="py-3 pr-3 font-medium">Action</th>
            <th className="py-3 pr-3 font-medium">Target</th>
            <th className="py-3 pr-3 font-medium">Severity</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50/60">
              <td className="py-3">
                <input
                  type="checkbox"
                  checked={selected.has(row.id)}
                  onChange={() => toggleOne(row.id)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
              </td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.timestamp}</td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2">
                  <Avatar name={row.user} size="sm" />
                  <span className="font-medium text-ink-900">{row.user}</span>
                </div>
              </td>
              <td className="py-3 pr-3 text-slate-600">{row.department}</td>
              <td className="py-3 pr-3 text-slate-600">{row.module}</td>
              <td className="py-3 pr-3 text-slate-600">{row.action}</td>
              <td className="py-3 pr-3 text-slate-600">{row.target}</td>
              <td className="py-3 pr-3">
                <Badge label={row.severity} tone={severityTone[row.severity]} />
              </td>
              <td className="py-3 pr-3">
                <Badge label={row.status} tone={auditStatusTone[row.status]} />
              </td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${row.action}`}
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
