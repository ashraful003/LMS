import { Card, CardHeader } from "@/components/common/Card";
import type { OutputFormat } from "@/lib/data/transcodingQueue";

export function OutputFormatBreakdownCard({ items }: { items: OutputFormat[] }) {
  return (
    <Card>
      <CardHeader title="Output Format Breakdown" className="mb-1" />
      <p className="-mt-3 mb-4 text-sm text-slate-500">Most popular output formats in completed jobs.</p>
      <ul className="space-y-3">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id} className="flex items-center gap-3">
              <Icon className="h-3.5 w-3.5 flex-none text-slate-400" />
              <span className="w-28 flex-none truncate text-sm text-slate-600">{item.label}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full" style={{ width: `${item.percent}%`, backgroundColor: item.color }} />
              </div>
              <span className="w-10 flex-none text-right text-sm font-medium text-ink-900">{item.percent}%</span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
