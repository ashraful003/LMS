"use client";

import { useState } from "react";
import { Lock, Info, Mountain } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";

export function LoginPageBrandingCard() {
  const [welcomeText, setWelcomeText] = useState("Welcome to Acme Corp Learning");
  const [showTagline, setShowTagline] = useState(true);
  const [tagline, setTagline] = useState("Learn. Grow. Succeed. Together.");

  return (
    <Card>
      <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-ink-900">
        <Lock className="h-4 w-4 text-brand-500" />
        Login Page Branding
        <Info className="h-3.5 w-3.5 text-slate-300" />
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1.5 text-sm font-medium text-slate-700">Background Image</p>
          <div className="flex h-16 w-24 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-gradient-to-br from-blue-50 to-brand-100">
            <Mountain className="h-6 w-6 text-brand-400" />
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button variant="secondary" size="sm">
              Change Image
            </Button>
            <Button variant="danger" size="sm">
              Remove
            </Button>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">Recommended: 1920x1080px (JPG, PNG)</p>
        </div>
        <div className="space-y-3">
          <div>
            <p className="mb-1.5 text-sm font-medium text-slate-700">Welcome Text</p>
            <Input value={welcomeText} onChange={(e) => setWelcomeText(e.target.value.slice(0, 100))} maxLength={100} />
            <p className="mt-1 text-right text-xs text-slate-400">{welcomeText.length}/100</p>
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={showTagline}
              onChange={(e) => setShowTagline(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            Show organization tagline
          </label>
          {showTagline && (
            <div>
              <Input value={tagline} onChange={(e) => setTagline(e.target.value.slice(0, 100))} maxLength={100} />
              <p className="mt-1 text-right text-xs text-slate-400">{tagline.length}/100</p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
