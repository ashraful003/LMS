import { Check } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { PendingEnrollmentRequest } from "@/lib/data/enrollments";

export function PendingEnrollmentRequestsCard({ title, items }: { title: string; items: PendingEnrollmentRequest[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title={title} action={<ViewAllLink label="View All" />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[520px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-3 font-medium">Learner Name</th>
              <th className="pb-2 pr-3 font-medium">Course / Program</th>
              <th className="pb-2 pr-3 font-medium">Department</th>
              <th className="pb-2 pr-3 font-medium">Requested On</th>
              <th className="pb-2 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{item.learner}</td>
                <td className="py-2.5 pr-3 text-slate-600">{item.course}</td>
                <td className="py-2.5 pr-3 text-slate-600">{item.department}</td>
                <td className="py-2.5 pr-3 whitespace-nowrap text-slate-500">{item.requestedOn}</td>
                <td className="py-2.5">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600"
                  >
                    <Check className="h-3.5 w-3.5" />
                    Approve
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
