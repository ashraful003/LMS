import { CircleCheck, ArrowRight } from "lucide-react";
import { Card } from "@/components/common/Card";
import type { GuidelineItem } from "@/lib/data/tenantBranding";

export function BrandingGuidelinesCard({ items }: { items: GuidelineItem[] }) {
  return (
    <Card>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">Branding Guidelines &amp; Validation</h3>
        <button type="button" className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
          View Guide
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.label} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2 text-slate-600">
              <CircleCheck className="h-4 w-4 flex-none text-emerald-500" />
              {item.label}
            </span>
            <span className="flex-none font-medium text-ink-900">{item.value}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
