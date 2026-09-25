"use client";

import { useState } from "react";
import { MoreHorizontal, GitBranch } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import { careerPathStatusTone, type CareerPath } from "@/lib/data/careerDevelopment";

export function CareerPathTable({ rows }: { rows: CareerPath[] }) {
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
      <table className="w-full min-w-[960px] border-collapse text-sm">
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
            <th className="py-3 pr-3 font-medium">Path Name</th>
            <th className="py-3 pr-3 font-medium">Department / Function</th>
            <th className="py-3 pr-3 font-medium">Target Role</th>
            <th className="py-3 pr-3 font-medium">Employees Assigned</th>
            <th className="py-3 pr-3 font-medium">Completion Rate</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((path) => (
            <tr key={path.id} className="hover:bg-slate-50/60">
              <td className="py-3">
                <input
                  type="checkbox"
                  checked={selected.has(path.id)}
                  onChange={() => toggleOne(path.id)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
              </td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <GitBranch className="h-4 w-4" />
                  </span>
                  <span className="font-medium text-ink-900">{path.name}</span>
                </div>
              </td>
              <td className="py-3 pr-3 text-slate-600">{path.department}</td>
              <td className="py-3 pr-3 text-slate-600">{path.targetRole}</td>
              <td className="py-3 pr-3 text-slate-600">{path.employeesAssigned}</td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2">
                  <ProgressBar value={path.completionRate} tone={careerPathStatusTone[path.status]} className="w-20" />
                  <span className="font-medium text-ink-900">{path.completionRate}%</span>
                </div>
              </td>
              <td className="py-3 pr-3">
                <Badge label={path.status} tone={careerPathStatusTone[path.status]} />
              </td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${path.name}`}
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
