"use client";

import { useState } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

interface NumberStepperInputProps {
  defaultValue?: number;
  min?: number;
  step?: number;
}

export function NumberStepperInput({ defaultValue = 0, min = 0, step = 1 }: NumberStepperInputProps) {
  const [value, setValue] = useState(defaultValue);

  return (
    <div className="flex h-10 items-center rounded-lg border border-slate-200 bg-white pr-1 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
      <input
        type="number"
        value={value}
        min={min}
        step={step}
        onChange={(e) => setValue(Number(e.target.value))}
        className="h-full w-full min-w-0 flex-1 rounded-lg bg-transparent px-3 text-sm text-slate-700 [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <div className="flex flex-none flex-col">
        <button
          type="button"
          onClick={() => setValue((v) => v + step)}
          className="flex h-4 w-5 items-center justify-center text-slate-400 hover:text-slate-600"
          aria-label="Increase"
        >
          <ChevronUp className="h-3 w-3" />
        </button>
        <button
          type="button"
          onClick={() => setValue((v) => Math.max(min, v - step))}
          className="flex h-4 w-5 items-center justify-center text-slate-400 hover:text-slate-600"
          aria-label="Decrease"
        >
          <ChevronDown className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
