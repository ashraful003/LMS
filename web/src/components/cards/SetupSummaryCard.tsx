import { Building2 } from "lucide-react";
import { Card } from "@/components/common/Card";
import type { SummaryField } from "@/lib/data/addOrganization";

function SummaryRow({ field }: { field: SummaryField }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-slate-500">{field.label}</span>
      <span className="font-medium text-ink-900">{field.value}</span>
    </div>
  );
}

interface SetupSummaryCardProps {
  organizationFields: SummaryField[];
  subscriptionFields: SummaryField[];
}

export function SetupSummaryCard({ organizationFields, subscriptionFields }: SetupSummaryCardProps) {
  return (
    <Card>
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Building2 className="h-4.5 w-4.5" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-ink-900">Setup Summary</h3>
          <p className="text-xs text-slate-500">Review your configuration before proceeding.</p>
        </div>
      </div>

      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Organization</p>
      <div className="space-y-2">
        {organizationFields.map((field) => (
          <SummaryRow key={field.label} field={field} />
        ))}
      </div>

      <div className="my-4 border-t border-slate-100" />

      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Subscription</p>
      <div className="space-y-2">
        {subscriptionFields.map((field) => (
          <SummaryRow key={field.label} field={field} />
        ))}
        <div className="flex items-center justify-between gap-3 pt-1 text-sm">
          <span className="font-semibold text-ink-900">Estimated Monthly Cost</span>
          <span className="font-semibold text-ink-900">&mdash;</span>
        </div>
      </div>
    </Card>
  );
}
