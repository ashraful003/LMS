import { Star } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { VendorLogo } from "@/components/common/VendorLogo";
import type { TopPerformingVendor } from "@/lib/data/vendors";

export function TopPerformingVendorsCard({ items }: { items: TopPerformingVendor[] }) {
  return (
    <Card>
      <CardHeader title="Top Performing Vendors" action={<ViewAllLink label="View All" />} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-3 font-medium">Vendor Name</th>
              <th className="pb-2 pr-3 font-medium">Avg Rating</th>
              <th className="pb-2 pr-3 font-medium">Programs</th>
              <th className="pb-2 font-medium">Learners</th>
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
                <td className="py-2.5 pr-3">
                  <span className="flex items-center gap-1 font-medium text-ink-900">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {item.avgRating.toFixed(1)}
                  </span>
                </td>
                <td className="py-2.5 pr-3 text-slate-600">{item.programs}</td>
                <td className="py-2.5 text-slate-600">{item.learners.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
