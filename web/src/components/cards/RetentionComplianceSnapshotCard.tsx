import { ChevronRight } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { retentionStatusTone, type RetentionItem } from "@/lib/data/audit";

export function RetentionComplianceSnapshotCard({ items }: { items: RetentionItem[] }) {
  return (
    <Card>
      <CardHeader title="Retention & Compliance Snapshot" />
      <div className="flex flex-col gap-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              className="flex items-center gap-3 rounded-lg p-2.5 text-left transition-colors hover:bg-slate-50"
            >
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon className="h-4.5 w-4.5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-ink-900">{item.title}</span>
                <span className="block truncate text-xs text-slate-500">{item.subtitle}</span>
              </span>
              <Badge label={item.statusLabel} tone={retentionStatusTone[item.status]} withDot={false} />
              <ChevronRight className="h-4 w-4 flex-none text-slate-300" />
            </button>
          );
        })}
      </div>
    </Card>
  );
}
