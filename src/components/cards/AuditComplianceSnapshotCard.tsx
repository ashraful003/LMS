import * as icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { complianceItemStatusTone, type ComplianceSnapshotItem } from "@/lib/data/platformAuditLogs";

export function AuditComplianceSnapshotCard({ items }: { items: ComplianceSnapshotItem[] }) {
  return (
    <Card>
      <CardHeader title="Compliance Snapshot" action={<ViewAllLink label="View Details" />} />
      <ul className="space-y-4">
        {items.map((item) => {
          const Icon = (icons[item.icon as keyof typeof icons] as LucideIcon) ?? icons.Circle;
          return (
            <li key={item.id} className="flex items-start gap-3">
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-ink-900">{item.title}</p>
                <p className="truncate text-xs text-slate-500">
                  <span className="font-medium text-ink-900">{item.value}</span> {item.subtitle}
                </p>
              </div>
              <Badge label={item.status} tone={complianceItemStatusTone[item.status]} withDot={false} />
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
