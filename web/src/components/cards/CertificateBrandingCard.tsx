"use client";

import { useState } from "react";
import { Award, Info, Mountain } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";

export function CertificateBrandingCard() {
  const [footerText, setFooterText] = useState("Powered by Acme Corp");

  return (
    <Card>
      <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-ink-900">
        <Award className="h-4 w-4 text-brand-500" />
        Certificate Branding
        <Info className="h-3.5 w-3.5 text-slate-300" />
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 text-sm font-medium text-slate-700">Certificate Logo</p>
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
          <p className="mb-1.5 text-sm font-medium text-slate-700">Signature Image (Optional)</p>
          <div className="flex items-center gap-2">
            <div className="flex h-11 flex-1 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 px-3">
              <span className="font-signature text-lg italic text-ink-900" style={{ fontFamily: "cursive" }}>
                Sarah Khan
              </span>
            </div>
            <Button variant="secondary" size="sm">
              Change
            </Button>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <p className="mb-1.5 text-sm font-medium text-slate-700">Certificate Footer Text</p>
        <Input value={footerText} onChange={(e) => setFooterText(e.target.value.slice(0, 100))} maxLength={100} />
        <p className="mt-1 text-right text-xs text-slate-400">{footerText.length}/100</p>
      </div>
    </Card>
  );
}
