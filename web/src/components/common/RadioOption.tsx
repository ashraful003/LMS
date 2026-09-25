"use client";

import { cn } from "@/lib/utils";

interface RadioOptionProps {
  label: string;
  name: string;
  checked: boolean;
  onSelect: () => void;
}

export function RadioOption({ label, name, checked, onSelect }: RadioOptionProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex items-center gap-2 text-sm font-medium text-ink-900"
      role="radio"
      aria-checked={checked}
      name={name}
    >
      <span
        className={cn(
          "flex h-4 w-4 flex-none items-center justify-center rounded-full border-2",
          checked ? "border-brand-600" : "border-slate-300",
        )}
      >
        {checked && <span className="h-2 w-2 rounded-full bg-brand-600" />}
      </span>
      {label}
    </button>
  );
}
