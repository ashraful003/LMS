"use client";

import { useState } from "react";
import { MoreHorizontal, ChevronDown } from "lucide-react";
import { Avatar } from "@/components/common/Avatar";
import { Badge } from "@/components/common/Badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import type { Department } from "@/lib/data/departments";

export function DepartmentTable({ rows }: { rows: Department[] }) {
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
      <table className="w-full min-w-[900px] border-collapse text-sm">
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
                Department Name <ChevronDown className="h-3.5 w-3.5" />
              </span>
            </th>
            <th className="py-3 pr-3 font-medium">Department Head</th>
            <th className="py-3 pr-3 font-medium">Employees</th>
            <th className="py-3 pr-3 font-medium">Active Learners</th>
            <th className="py-3 pr-3 font-medium">Completion Rate</th>
            <th className="py-3 pr-3 font-medium">Compliance Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((dept) => (
            <tr key={dept.id} className="hover:bg-slate-50/60">
              <td className="py-3">
                <input
                  type="checkbox"
                  checked={selected.has(dept.id)}
                  onChange={() => toggleOne(dept.id)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
              </td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2.5">
                  <Avatar name={dept.name} size="sm" />
                  <span className="font-medium text-ink-900">{dept.name}</span>
                </div>
              </td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2.5">
                  <Avatar name={dept.head} size="sm" />
                  <span className="text-slate-600">{dept.head}</span>
                </div>
              </td>
              <td className="py-3 pr-3 text-slate-600">{dept.employees}</td>
              <td className="py-3 pr-3 text-slate-600">{dept.activeLearners}</td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2">
                  <ProgressBar value={dept.completionRate} tone="info" className="w-20" />
                  <span className="font-medium text-ink-900">{dept.completionRate}%</span>
                </div>
              </td>
              <td className="py-3 pr-3">
                <Badge label={dept.complianceStatus} tone={dept.complianceTone} />
              </td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${dept.name}`}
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
