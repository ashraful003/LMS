import { FileText } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { PendingAcknowledgement } from "@/lib/data/compliance";

export function PendingAcknowledgementsCard({ title, items }: { title: string; items: PendingAcknowledgement[] }) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      <ul className="space-y-3.5">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <FileText className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink-900">{item.title}</p>
              <p className="text-xs text-slate-500">{item.employeeCount} employees</p>
            </div>
            <button type="button" className="flex-none text-xs font-semibold text-brand-600 hover:text-brand-700">
              Send Reminder
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
