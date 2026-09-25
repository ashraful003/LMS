import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { BrandAssetStatusItem } from "@/lib/data/tenantBranding";

export function BrandAssetStatusCard({ items }: { items: BrandAssetStatusItem[] }) {
  return (
    <Card>
      <CardHeader title="Brand Asset Status" action={<ViewAllLink />} />
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 flex-none rounded-full" style={{ backgroundColor: item.color }} />
            <span className="w-36 flex-none truncate text-sm text-slate-600">{item.label}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full" style={{ width: `${item.percent}%`, backgroundColor: item.color }} />
            </div>
            <span className="w-24 flex-none text-right text-sm text-ink-900">
              <span className="font-medium">
                {item.used} / {item.total}
              </span>{" "}
              <span className="text-slate-400">{item.percent}%</span>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
