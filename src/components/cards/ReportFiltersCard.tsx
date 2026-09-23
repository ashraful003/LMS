import type { ReactNode } from "react";
import { Calendar, Download, Send } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";

function FilterField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex-1 min-w-[160px]">
      <label className="mb-1.5 block text-xs font-medium text-slate-500">{label}</label>
      {children}
    </div>
  );
}

export function ReportFiltersCard() {
  return (
    <Card>
      <CardHeader
        title="Report Filters"
        action={
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
              Export Report
            </Button>
            <Button size="sm" icon={<Send className="h-4 w-4" />}>
              Schedule Report
            </Button>
          </div>
        }
      />
      <div className="flex flex-wrap gap-4">
        <FilterField label="Date Range">
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              readOnly
              value="Jan 01, 2025 - Jan 31, 2025"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-600 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </FilterField>
        <FilterField label="Department">
          <Select options={["All Departments", "Technology", "Operations", "Sales & Marketing", "Human Resources", "Finance"]} />
        </FilterField>
        <FilterField label="Course / Category">
          <Select options={["All Courses", "Leadership", "Compliance", "Technology", "Culture"]} />
        </FilterField>
        <FilterField label="Report Type">
          <Select options={["Learning Performance", "Compliance & Risk", "Participation", "Course Performance", "Department Overview"]} />
        </FilterField>
      </div>
    </Card>
  );
}
