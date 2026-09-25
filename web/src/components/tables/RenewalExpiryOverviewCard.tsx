import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { renewalOverviewStatusTone, type RenewalOverviewRow } from "@/lib/data/seats";

export function RenewalExpiryOverviewCard({ rows }: { rows: RenewalOverviewRow[] }) {
  return (
    <Card>
      <CardHeader title="Renewal & Expiry Overview" action={<ViewAllLink label="View All" />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-3 font-medium">Plan Type</th>
              <th className="pb-2 pr-3 font-medium">Total Seats</th>
              <th className="pb-2 pr-3 font-medium">Renewal Date</th>
              <th className="pb-2 pr-3 font-medium">Days Left</th>
              <th className="pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.planType} className={row.isTotal ? "font-semibold text-ink-900" : undefined}>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{row.planType}</td>
                <td className="py-2.5 pr-3 text-slate-600">{row.totalSeats}</td>
                <td className="py-2.5 pr-3 whitespace-nowrap text-slate-500">{row.renewalDate ?? "–"}</td>
                <td className="py-2.5 pr-3 text-slate-600">{row.daysLeft ?? "–"}</td>
                <td className="py-2.5">{row.status && <Badge label={row.status} tone={renewalOverviewStatusTone[row.status]} />}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
