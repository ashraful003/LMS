"use client";

import { useState } from "react";
import { MoreHorizontal, ChevronUp, FileText } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import type { LearningPlan } from "@/lib/data/learningPlans";

export function LearningPlanTable({ rows }: { rows: LearningPlan[] }) {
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
            <th className="py-3 pr-3 font-medium">
              <span className="flex items-center gap-1">
                Plan Name <ChevronUp className="h-3.5 w-3.5" />
              </span>
            </th>
            <th className="py-3 pr-3 font-medium">Audience / Department</th>
            <th className="py-3 pr-3 font-medium">Assigned</th>
            <th className="py-3 pr-3 font-medium">Courses</th>
            <th className="py-3 pr-3 font-medium">Completion Rate</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="py-3 pr-3 font-medium">Due Date</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((plan) => (
            <tr key={plan.id} className="hover:bg-slate-50/60">
              <td className="py-3">
                <input
                  type="checkbox"
                  checked={selected.has(plan.id)}
                  onChange={() => toggleOne(plan.id)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
              </td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-violet-50 text-violet-600">
                    <FileText className="h-4 w-4" />
                  </span>
                  <span className="font-medium text-ink-900">{plan.name}</span>
                </div>
              </td>
              <td className="py-3 pr-3 text-slate-600">{plan.audience}</td>
              <td className="py-3 pr-3 text-slate-600">{plan.assigned}</td>
              <td className="py-3 pr-3 text-slate-600">{plan.courses}</td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2">
                  <ProgressBar value={plan.completionRate} tone={plan.statusTone} className="w-20" />
                  <span className="font-medium text-ink-900">{plan.completionRate}%</span>
                </div>
              </td>
              <td className="py-3 pr-3">
                <Badge label={plan.status} tone={plan.statusTone} />
              </td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{plan.dueDate}</td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${plan.name}`}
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
