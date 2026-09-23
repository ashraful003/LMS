"use client";

import { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { Avatar } from "@/components/common/Avatar";
import { Badge } from "@/components/common/Badge";
import { requestTypeIcon, priorityTone, approvalStatusTone, type ApprovalRequest } from "@/lib/data/approvals";

export function ApprovalTable({ rows }: { rows: ApprovalRequest[] }) {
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
      <table className="w-full min-w-[1040px] border-collapse text-sm">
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
            <th className="py-3 pr-3 font-medium">Request Title</th>
            <th className="py-3 pr-3 font-medium">Request Type</th>
            <th className="py-3 pr-3 font-medium">Requested By</th>
            <th className="py-3 pr-3 font-medium">Department</th>
            <th className="py-3 pr-3 font-medium">Submitted Date</th>
            <th className="py-3 pr-3 font-medium">Priority</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => {
            const TypeIcon = requestTypeIcon[row.type];
            return (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="py-3">
                  <input
                    type="checkbox"
                    checked={selected.has(row.id)}
                    onChange={() => toggleOne(row.id)}
                    className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                </td>
                <td className="py-3 pr-3 font-medium text-ink-900">{row.title}</td>
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <TypeIcon className="h-3.5 w-3.5 flex-none text-slate-400" />
                    {row.type}
                  </span>
                </td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2">
                    <Avatar name={row.requestedBy} size="sm" />
                    <span className="text-slate-600">{row.requestedBy}</span>
                  </div>
                </td>
                <td className="py-3 pr-3 text-slate-600">{row.department}</td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.submittedDate}</td>
                <td className="py-3 pr-3">
                  <Badge label={row.priority} tone={priorityTone[row.priority]} />
                </td>
                <td className="py-3 pr-3">
                  <Badge label={row.status} tone={approvalStatusTone[row.status]} />
                </td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${row.title}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
