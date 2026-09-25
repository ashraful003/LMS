import { CheckCircle2 } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import type { ComplianceItem } from "@/lib/data/organizationDetail";

export function TenantHealthComplianceCard({ items }: { items: ComplianceItem[] }) {
  return (
    <Card>
      <CardHeader title="Tenant Health & Compliance" action={<ViewAllLink />} />
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.label} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-slate-600">
              <CheckCircle2 className="h-4 w-4 flex-none text-emerald-500" />
              {item.label}
            </span>
            {item.badge ? (
              <Badge label={item.badge.label} tone={item.badge.tone} />
            ) : (
              <span className="font-medium text-ink-900">{item.value}</span>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
