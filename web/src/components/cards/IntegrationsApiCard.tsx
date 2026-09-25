import { Link2 } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import type { IntegrationRow } from "@/lib/data/platformSettings";

const dotTone = {
  success: "bg-emerald-500",
  info: "bg-blue-500",
};

export function IntegrationsApiCard({ rows }: { rows: IntegrationRow[] }) {
  return (
    <Card>
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-cyan-50 text-cyan-600">
          <Link2 className="h-4.5 w-4.5" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-ink-900">Integrations &amp; API</h3>
          <p className="text-sm text-slate-500">Manage third-party integrations and API configurations.</p>
        </div>
      </div>
      <ul className="space-y-4">
        {rows.map((row) => (
          <li key={row.id} className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium text-slate-700">{row.label}</span>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 whitespace-nowrap text-sm text-slate-500">
                <span className={`h-1.5 w-1.5 flex-none rounded-full ${dotTone[row.statusTone]}`} />
                {row.statusText}
              </span>
              <Button variant="secondary" size="sm">
                {row.actionLabel}
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
