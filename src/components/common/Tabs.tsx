"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: TabItem[];
  defaultIndex?: number;
  onChange?: (index: number) => void;
}

export function Tabs({ tabs, defaultIndex = 0, onChange }: TabsProps) {
  const [active, setActive] = useState(defaultIndex);

  function select(idx: number) {
    setActive(idx);
    onChange?.(idx);
  }

  return (
    <div className="flex gap-1 overflow-x-auto no-scrollbar" role="tablist">
      {tabs.map((tab, idx) => (
        <button
          key={tab.label}
          type="button"
          role="tab"
          aria-selected={active === idx}
          onClick={() => select(idx)}
          className={cn(
            "flex-none whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors",
            active === idx
              ? "border-brand-600 text-brand-700"
              : "border-transparent text-slate-500 hover:text-ink-900",
          )}
        >
          {tab.label}
          {tab.count !== undefined && <span className="ml-1 text-slate-400">({tab.count})</span>}
        </button>
      ))}
    </div>
  );
}
