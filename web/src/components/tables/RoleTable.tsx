"use client";

import { useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { cn } from "@/lib/utils";
import type { StatusTone } from "@/lib/types";
import { roleIcon, roleIconTone, roleStatusTone, type Role } from "@/lib/data/roles";

const iconToneStyles: Record<StatusTone, string> = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-slate-100 text-slate-500",
};

export function RoleTable({ rows }: { rows: Role[] }) {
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
      <table className="w-full min-w-[980px] border-collapse text-sm">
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
            <th className="py-3 pr-3 font-medium">Role Name</th>
            <th className="py-3 pr-3 font-medium">Scope</th>
            <th className="py-3 pr-3 font-medium">Assigned Users</th>
            <th className="py-3 pr-3 font-medium">Permission Count</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="py-3 pr-3 font-medium">Last Updated</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => {
            const Icon = roleIcon[row.name];
            const tone = roleIconTone[row.name] ?? "neutral";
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
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2.5">
                    <span className={cn("flex h-7 w-7 flex-none items-center justify-center rounded-lg", iconToneStyles[tone])}>
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium text-ink-900">{row.name}</span>
                  </div>
                </td>
                <td className="py-3 pr-3 text-slate-600">{row.scope}</td>
                <td className="py-3 pr-3 text-slate-600">{row.assignedUsers}</td>
                <td className="py-3 pr-3 text-slate-600">{row.permissionCount}</td>
                <td className="py-3 pr-3">
                  <Badge label={row.status} tone={roleStatusTone[row.status]} />
                </td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.lastUpdated}</td>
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
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
