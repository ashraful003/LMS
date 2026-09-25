import { Calendar, Download } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";

interface BudgetOverviewCardProps {
  spentLabel: string;
  spentPercent: number;
  remainingLabel: string;
  remainingPercent: number;
}

export function BudgetOverviewCard({ spentLabel, spentPercent, remainingLabel, remainingPercent }: BudgetOverviewCardProps) {
  return (
    <Card>
      <CardHeader
        title="Budget Overview"
        action={
          <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
            Export
          </Button>
        }
      />

      <div className="flex flex-wrap gap-4">
        <div className="min-w-[160px] flex-1">
          <label className="mb-1.5 block text-xs font-medium text-slate-500">Date Range</label>
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              readOnly
              value="Jan 01, 2025 - Jan 31, 2025"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-600 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>
        <div className="min-w-[160px] flex-1">
          <label className="mb-1.5 block text-xs font-medium text-slate-500">Department</label>
          <Select options={["All Departments", "Technology", "Operations", "Sales & Marketing", "Human Resources", "Finance"]} />
        </div>
        <div className="min-w-[160px] flex-1">
          <label className="mb-1.5 block text-xs font-medium text-slate-500">Category</label>
          <Select options={["All Categories", "Course Fees", "Certifications", "Travel & Lodging", "Tools & Software", "Trainer Fees", "Events & Workshops"]} />
        </div>
        <div className="min-w-[160px] flex-1">
          <label className="mb-1.5 block text-xs font-medium text-slate-500">Status</label>
          <Select options={["All Statuses", "Approved", "Pending", "Under Review", "Rejected"]} />
        </div>
      </div>

      <div className="mt-5">
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
          <div className="h-full bg-brand-600" style={{ width: `${spentPercent}%` }} />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="flex items-center gap-1.5 text-slate-600">
            <span className="h-2.5 w-2.5 flex-none rounded-full bg-brand-600" />
            {spentLabel} Spent ({spentPercent}%)
          </span>
          <span className="flex items-center gap-1.5 text-slate-600">
            <span className="h-2.5 w-2.5 flex-none rounded-full bg-slate-200" />
            {remainingLabel} Remaining ({remainingPercent}%)
          </span>
        </div>
      </div>
    </Card>
  );
}
