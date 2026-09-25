"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface CharCountTextareaProps {
  placeholder?: string;
  maxLength: number;
  rows?: number;
  className?: string;
}

export function CharCountTextarea({ placeholder, maxLength, rows = 3, className }: CharCountTextareaProps) {
  const [value, setValue] = useState("");
  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        className={cn(
          "w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700",
          "placeholder:text-slate-400 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100",
          className,
        )}
      />
      <p className="mt-1 text-right text-xs text-slate-400">
        {value.length}/{maxLength}
      </p>
    </div>
  );
}
