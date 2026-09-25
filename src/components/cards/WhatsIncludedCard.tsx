import { FileCheck2, CircleCheck } from "lucide-react";
import { Card } from "@/components/common/Card";

export function WhatsIncludedCard({ items }: { items: string[] }) {
  return (
    <Card>
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <FileCheck2 className="h-4.5 w-4.5" />
        </span>
        <h3 className="text-base font-semibold text-ink-900">What&apos;s Included</h3>
      </div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
            <CircleCheck className="h-4 w-4 flex-none text-emerald-500" />
            {item}
          </li>
        ))}
      </ul>
    </Card>
  );
}
