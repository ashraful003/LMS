"use client";

import { useState } from "react";
import * as icons from "lucide-react";
import { MoreHorizontal, ChevronUp, type LucideIcon } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import { cn } from "@/lib/utils";
import type { Course } from "@/lib/data/courses";

const iconToneStyles = {
  success: "bg-emerald-50 text-emerald-600",
  warning: "bg-amber-50 text-amber-600",
  danger: "bg-rose-50 text-rose-600",
  info: "bg-blue-50 text-blue-600",
  neutral: "bg-slate-100 text-slate-500",
};

export function CourseTable({ rows }: { rows: Course[] }) {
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
                Course Name <ChevronUp className="h-3.5 w-3.5" />
              </span>
            </th>
            <th className="py-3 pr-3 font-medium">Category</th>
            <th className="py-3 pr-3 font-medium">Format</th>
            <th className="py-3 pr-3 font-medium">Enrolled</th>
            <th className="py-3 pr-3 font-medium">Completion Rate</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="py-3 pr-3 font-medium">Last Updated</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((course) => {
            const Icon = (icons[course.icon as keyof typeof icons] as LucideIcon) ?? icons.Circle;
            return (
              <tr key={course.id} className="hover:bg-slate-50/60">
                <td className="py-3">
                  <input
                    type="checkbox"
                    checked={selected.has(course.id)}
                    onChange={() => toggleOne(course.id)}
                    className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                </td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2.5">
                    <span className={cn("flex h-8 w-8 flex-none items-center justify-center rounded-lg", iconToneStyles[course.iconTone])}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-medium text-ink-900">{course.name}</span>
                  </div>
                </td>
                <td className="py-3 pr-3 text-slate-600">{course.category}</td>
                <td className="py-3 pr-3 text-slate-600">{course.format}</td>
                <td className="py-3 pr-3 text-slate-600">{course.enrolled}</td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2">
                    <ProgressBar value={course.completionRate} tone={course.statusTone === "success" ? "info" : course.statusTone} className="w-20" />
                    <span className="font-medium text-ink-900">{course.completionRate}%</span>
                  </div>
                </td>
                <td className="py-3 pr-3">
                  <Badge label={course.status} tone={course.statusTone} />
                </td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{course.lastUpdated}</td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${course.name}`}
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
