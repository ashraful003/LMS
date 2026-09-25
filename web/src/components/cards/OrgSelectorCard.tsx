"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Card } from "@/components/common/Card";
import { OrgLogo } from "@/components/common/OrgLogo";
import { Badge } from "@/components/common/Badge";
import type { OrgOption } from "@/lib/data/tenantBranding";

export function OrgSelectorCard({ options }: { options: OrgOption[] }) {
  const [selected, setSelected] = useState(options[0]);
  const [open, setOpen] = useState(false);

  return (
    <Card className="relative">
      <p className="mb-2 text-sm font-semibold text-ink-900">Select Organization</p>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-full items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3 text-left hover:bg-slate-50"
      >
        <OrgLogo code={selected.code} name={selected.name} size="sm" />
        <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink-900">{selected.name}</span>
        <Badge label={selected.status} tone="success" />
        <ChevronDown className="h-4 w-4 flex-none text-slate-400" />
      </button>
      {open && (
        <ul className="absolute left-5 right-5 top-full z-20 mt-1 rounded-lg border border-slate-100 bg-white py-1.5 shadow-popover">
          {options.map((option) => (
            <li key={option.code}>
              <button
                type="button"
                onClick={() => {
                  setSelected(option);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-2.5 px-3 py-2 text-left hover:bg-slate-50"
              >
                <OrgLogo code={option.code} name={option.name} size="sm" />
                <span className="flex-1 truncate text-sm text-ink-900">{option.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
