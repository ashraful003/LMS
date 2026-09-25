import { Globe, Info, ArrowRight } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Input } from "@/components/common/Input";
import { Badge } from "@/components/common/Badge";

export function DomainSubdomainCard() {
  return (
    <Card>
      <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-ink-900">
        <Globe className="h-4 w-4 text-brand-500" />
        Domain &amp; Subdomain
        <Info className="h-3.5 w-3.5 text-slate-300" />
      </h3>
      <div className="space-y-4">
        <div>
          <p className="mb-1.5 text-sm font-medium text-slate-700">Subdomain</p>
          <div className="flex items-center gap-1.5">
            <Input defaultValue="acme" className="flex-1" />
            <span className="flex-none text-sm text-slate-500">.proshikhon.com</span>
          </div>
        </div>
        <div>
          <p className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
            Custom Domain (Optional)
            <Info className="h-3.5 w-3.5 text-slate-300" />
          </p>
          <div className="flex items-center gap-2">
            <Input defaultValue="lms.acmecorp.com" className="flex-1" />
            <Badge label="Connected" tone="success" />
          </div>
        </div>
        <button type="button" className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700">
          View DNS Setup Guide
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </Card>
  );
}
