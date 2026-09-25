"use client";

import { useState } from "react";
import { Mail, Info, Mountain } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Select } from "@/components/common/Select";
import { emailTemplateStyleOptions } from "@/lib/data/tenantBranding";

export function EmailBrandingCard() {
  const [footerText, setFooterText] = useState("© 2024 Acme Corp. All rights reserved. Learning today. A brighter tomorrow.");

  return (
    <Card>
      <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-ink-900">
        <Mail className="h-4 w-4 text-brand-500" />
        Email Branding
        <Info className="h-3.5 w-3.5 text-slate-300" />
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 text-sm font-medium text-slate-700">Email Logo</p>
          <div className="flex items-center gap-2">
            <div className="flex h-11 flex-1 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3">
              <Mountain className="h-4 w-4 text-brand-600" />
              <span className="text-sm font-bold text-ink-900">acme</span>
            </div>
            <Button variant="secondary" size="sm">
              Change
            </Button>
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-sm font-medium text-slate-700">Email Footer Text</p>
          <textarea
            value={footerText}
            onChange={(e) => setFooterText(e.target.value.slice(0, 200))}
            rows={2}
            maxLength={200}
            className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
          <p className="mt-1 text-right text-xs text-slate-400">{footerText.length}/200</p>
        </div>
      </div>
      <div className="mt-1">
        <p className="mb-1.5 text-sm font-medium text-slate-700">Email Template Style</p>
        <Select options={emailTemplateStyleOptions} />
      </div>
    </Card>
  );
}
