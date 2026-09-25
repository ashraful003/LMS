import type { ReactNode } from "react";
import { Calendar, Download, CalendarClock, Plus } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { dateRangeOptions, organizationGroupOptions, industryOptions, reportTypeOptions } from "@/lib/data/globalReports";

function FilterField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="min-w-[160px] flex-1">
      <label className="mb-1.5 block text-xs font-medium text-slate-500">{label}</label>
      {children}
    </div>
  );
}

export function GlobalReportFiltersCard() {
  return (
    <Card>
      <div className="flex flex-wrap items-end gap-4">
        <FilterField label="Date Range">
          <div className="relative">
            <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              readOnly
              defaultValue={dateRangeOptions[0]}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-600 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </FilterField>
        <FilterField label="Organization Group">
          <Select options={organizationGroupOptions} />
        </FilterField>
        <FilterField label="Industry">
          <Select options={industryOptions} />
        </FilterField>
        <FilterField label="Report Type">
          <Select options={reportTypeOptions} />
        </FilterField>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <Button variant="secondary" icon={<Download className="h-4 w-4" />}>
            Export
          </Button>
          <Button variant="secondary" icon={<CalendarClock className="h-4 w-4" />}>
            Schedule Report
          </Button>
          <Button icon={<Plus className="h-4 w-4" />}>Create Custom Report</Button>
        </div>
      </div>
    </Card>
  );
}
