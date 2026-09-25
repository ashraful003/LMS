"use client";

import { useState } from "react";
import { Eye, Maximize2, Mountain } from "lucide-react";
import { Card } from "@/components/common/Card";
import { cn } from "@/lib/utils";

function LoginPreview() {
  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 sm:grid-cols-2">
      <div className="relative flex flex-col justify-center gap-2 bg-gradient-to-br from-brand-600 to-brand-800 p-6 text-white">
        <p className="text-lg font-bold leading-tight">Welcome to Proshikhon</p>
        <p className="text-xs text-brand-100">Learn &middot; Grow &middot; Perform</p>
        <Mountain className="absolute -bottom-4 -right-2 h-20 w-20 text-white/20" />
      </div>
      <div className="flex flex-col gap-3 bg-white p-6">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 flex-none items-center justify-center rounded-lg bg-brand-600 text-white">
            <Mountain className="h-3.5 w-3.5" />
          </span>
          <span className="text-sm font-bold text-ink-900">Acme Corp</span>
        </div>
        <p className="text-sm font-semibold text-ink-900">Sign in to your account</p>
        <div className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs leading-9 text-slate-400">Email address</div>
        <div className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs leading-9 text-slate-400">Password</div>
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1.5">
            <input type="checkbox" className="h-3.5 w-3.5 rounded border-slate-300" readOnly />
            Remember me
          </span>
          <span className="text-brand-600">Forgot password?</span>
        </div>
        <div className="rounded-lg bg-brand-600 py-2 text-center text-xs font-semibold text-white">Sign In</div>
        <p className="text-center text-[10px] text-slate-400">Powered by Proshikhon</p>
      </div>
    </div>
  );
}

function GenericPreview({ label }: { label: string }) {
  return (
    <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 text-sm text-slate-400">
      {label} preview
    </div>
  );
}

export function PlatformPreviewCard({ tabs }: { tabs: string[] }) {
  const [active, setActive] = useState(0);

  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-semibold text-ink-900">
          <Eye className="h-4 w-4 text-brand-500" />
          Platform Preview
        </h3>
        <button type="button" className="flex items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700">
          <Maximize2 className="h-3.5 w-3.5" />
          Full Preview
        </button>
      </div>
      <div className="mb-4 inline-flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
        {tabs.map((tab, idx) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(idx)}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              active === idx ? "bg-white text-brand-700 shadow-sm" : "text-slate-500 hover:text-ink-900",
            )}
          >
            {tab}
          </button>
        ))}
      </div>
      {active === 0 ? <LoginPreview /> : <GenericPreview label={tabs[active]} />}
    </Card>
  );
}
