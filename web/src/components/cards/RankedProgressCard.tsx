import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { ProgressBar } from "@/components/common/ProgressBar";
import type { StatusTone } from "@/lib/types";

export interface RankedProgressItem {
  rank: number;
  label: string;
  sublabel?: string;
  percent: number;
  /** Overrides the default blue bar, e.g. red/amber for at-risk items. */
  tone?: StatusTone;
}

interface RankedProgressCardProps {
  title: string;
  items: RankedProgressItem[];
  rowLabel?: string;
  columnLabel?: string;
  /** Plain description line under the title, instead of the rowLabel/columnLabel column headers. */
  description?: string;
}

export function RankedProgressCard({ title, items, rowLabel = "Department", columnLabel = "Completion Rate", description }: RankedProgressCardProps) {
  return (
    <Card>
      <CardHeader title={title} action={<ViewAllLink />} />
      {description ? (
        <p className="-mt-3 mb-4 text-sm text-slate-500">{description}</p>
      ) : (
        <div className="mb-2 flex items-center justify-between text-xs font-medium uppercase tracking-wide text-slate-400">
          <span>{rowLabel}</span>
          <span>{columnLabel}</span>
        </div>
      )}
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.rank} className="flex items-center gap-3">
            <span className="flex h-6 w-6 flex-none items-center justify-center rounded-md bg-amber-50 text-xs font-semibold text-amber-600">
              {item.rank}
            </span>
            <span className="w-32 flex-none truncate text-sm text-slate-700 sm:w-40">{item.label}</span>
            {item.sublabel && (
              <span className="w-12 flex-none text-right text-sm text-slate-500">{item.sublabel}</span>
            )}
            <ProgressBar value={item.percent} tone={item.tone ?? "info"} className="flex-1" />
            <span className="w-10 flex-none text-right text-sm font-semibold text-ink-900">{item.percent}%</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
