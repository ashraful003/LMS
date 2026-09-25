"use client";

import { MoreHorizontal } from "lucide-react";
import { Avatar } from "@/components/common/Avatar";
import { Badge } from "@/components/common/Badge";
import { budgetCategoryIcon, budgetRequestStatusTone, type BudgetRequest } from "@/lib/data/budget";

export function BudgetRequestTable({ rows }: { rows: BudgetRequest[] }) {
  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[960px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="py-3 pr-3 font-medium">Request Title</th>
            <th className="py-3 pr-3 font-medium">Department</th>
            <th className="py-3 pr-3 font-medium">Requested By</th>
            <th className="py-3 pr-3 font-medium">Category</th>
            <th className="py-3 pr-3 font-medium">Amount</th>
            <th className="py-3 pr-3 font-medium">Submitted Date</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((row) => {
            const CategoryIcon = budgetCategoryIcon[row.category];
            return (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3 font-medium text-ink-900">{row.title}</td>
                <td className="py-3 pr-3 text-slate-600">{row.department}</td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2">
                    <Avatar name={row.requestedBy} size="sm" />
                    <span className="text-slate-600">{row.requestedBy}</span>
                  </div>
                </td>
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <CategoryIcon className="h-3.5 w-3.5 flex-none text-slate-400" />
                    {row.category}
                  </span>
                </td>
                <td className="py-3 pr-3 font-semibold text-ink-900">{row.amount}</td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.submittedDate}</td>
                <td className="py-3 pr-3">
                  <Badge label={row.status} tone={budgetRequestStatusTone[row.status]} />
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
