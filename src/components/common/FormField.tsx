import type { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  children: ReactNode;
  helperText?: string;
}

export function FormField({ label, children, helperText }: FormFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">{label}</label>
      {children}
      {helperText && <p className="mt-1.5 text-xs text-slate-500">{helperText}</p>}
    </div>
  );
}

interface ToggleFieldProps {
  label: string;
  helperText?: string;
  children: ReactNode;
}

export function ToggleField({ label, helperText, children }: ToggleFieldProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-sm font-medium text-slate-700">{label}</p>
        {helperText && <p className="mt-0.5 text-xs text-slate-500">{helperText}</p>}
      </div>
      {children}
    </div>
  );
}
