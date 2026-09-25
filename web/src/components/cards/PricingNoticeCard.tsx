import { Calculator } from "lucide-react";
import { Card } from "@/components/common/Card";

export function PricingNoticeCard() {
  return (
    <Card className="flex items-start gap-3 bg-blue-50/60">
      <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-white text-blue-600">
        <Calculator className="h-4.5 w-4.5" />
      </span>
      <p className="text-sm text-slate-600">Pricing will be calculated based on your selected plan and seat count.</p>
    </Card>
  );
}
