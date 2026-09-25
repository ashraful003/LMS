import { ShieldCheck, ArrowRight } from "lucide-react";
import { Card } from "@/components/common/Card";

export function SecurityComplianceCard() {
  return (
    <Card>
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <ShieldCheck className="h-4.5 w-4.5" />
        </span>
        <h3 className="text-base font-semibold text-ink-900">Security &amp; Compliance</h3>
      </div>
      <p className="text-sm leading-snug text-slate-500">
        All organizations are created with enterprise-grade security, data isolation, and compliance with global standards (GDPR, SOC 2).
      </p>
      <button type="button" className="mt-2 flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
        Learn more
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </Card>
  );
}
