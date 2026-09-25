import { ArrowRight } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import type { BillingField } from "@/lib/data/organizationDetail";

interface SubscriptionBillingCardProps {
  fields: BillingField[];
  paymentMethod: { brand: string; last4: string };
}

export function SubscriptionBillingCard({ fields, paymentMethod }: SubscriptionBillingCardProps) {
  return (
    <Card>
      <CardHeader title="Subscription & Billing" action={<ViewAllLink />} />
      <div className="space-y-2.5">
        {fields.map((field) => (
          <div key={field.label} className="flex items-center justify-between gap-3 text-sm">
            <span className="text-slate-500">{field.label}</span>
            <span className="flex items-center gap-1.5 font-medium text-ink-900">
              {field.dotTone && <span className="h-1.5 w-1.5 flex-none rounded-full bg-emerald-500" />}
              {field.value}
            </span>
          </div>
        ))}
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-slate-500">Payment Method</span>
          <span className="flex items-center gap-1.5 font-medium text-ink-900">
            <span className="flex h-5 items-center rounded bg-blue-600 px-1.5 text-[10px] font-bold text-white">{paymentMethod.brand}</span>
            &bull;&bull;&bull;&bull; {paymentMethod.last4}
          </span>
        </div>
      </div>
      <button type="button" className="mt-4 flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700">
        View Billing Details
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </Card>
  );
}
