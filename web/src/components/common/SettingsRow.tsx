import type { ReactNode } from "react";

interface SettingsRowProps {
  label: string;
  children: ReactNode;
  /** Rendered under the control, spanning the control column. */
  helperText?: string;
}

/** Label-left / control-right settings row used by the Platform Admin Settings cards. */
export function SettingsRow({ label, children, helperText }: SettingsRowProps) {
  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
      <span className="text-sm font-medium text-slate-600 sm:w-2/5 sm:flex-none">{label}</span>
      <div className="min-w-0 sm:w-3/5 sm:flex-1">
        {children}
        {helperText && <p className="mt-1.5 text-xs text-slate-500">{helperText}</p>}
      </div>
    </div>
  );
}
