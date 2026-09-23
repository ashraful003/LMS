import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { VendorLogo } from "@/components/common/VendorLogo";
import { renewalStatusTone, type UpcomingRenewal } from "@/lib/data/vendors";

export function UpcomingRenewalsCard({ items }: { items: UpcomingRenewal[] }) {
  return (
    <Card>
      <CardHeader title="Upcoming Renewals" action={<ViewAllLink label="View All" />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-3 font-medium">Vendor Name</th>
              <th className="pb-2 pr-3 font-medium">Contract End Date</th>
              <th className="pb-2 pr-3 font-medium">Days Left</th>
              <th className="pb-2 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="py-2.5 pr-3">
                  <div className="flex items-center gap-2">
                    <VendorLogo name={item.vendorName} size="sm" />
                    <span className="font-medium text-ink-900">{item.vendorName}</span>
                  </div>
                </td>
                <td className="py-2.5 pr-3 whitespace-nowrap text-slate-500">{item.contractEndDate}</td>
                <td className="py-2.5 pr-3 text-slate-600">{item.daysLeft}</td>
                <td className="py-2.5">
                  <Badge label={item.status} tone={renewalStatusTone[item.status]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
