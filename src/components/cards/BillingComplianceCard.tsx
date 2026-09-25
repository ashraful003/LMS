import { CreditCard } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import type { BillingComplianceRow } from "@/lib/data/platformSettings";

export function BillingComplianceCard({ rows }: { rows: BillingComplianceRow[] }) {
  return (
    <Card>
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-amber-50 text-amber-600">
          <CreditCard className="h-4.5 w-4.5" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-ink-900">Billing &amp; Compliance Snapshot</h3>
          <p className="text-sm text-slate-500">View billing information and compliance status.</p>
        </div>
      </div>
      <ul className="space-y-4">
        {rows.map((row) => (
          <li key={row.id} className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-slate-700">{row.label}</span>
            {row.kind === "badge" ? (
              <Badge label={row.value} tone={row.tone ?? "neutral"} withDot={false} />
            ) : row.kind === "button" ? (
              <div className="flex items-center gap-3">
                <span className="whitespace-nowrap text-sm text-slate-600">{row.value}</span>
                <Button variant="secondary" size="sm">
                  {row.buttonLabel}
                </Button>
              </div>
            ) : (
              <span className="text-sm text-slate-600">{row.value}</span>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}
