import { ChevronDown } from "lucide-react";

export function ColorSelectField({ color, hex }: { color: string; hex: string }) {
  return (
    <button
      type="button"
      className="flex h-10 w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 hover:bg-slate-50 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
    >
      <span className="h-5 w-5 flex-none rounded-md border border-slate-200" style={{ backgroundColor: color }} />
      <span className="flex-1 text-left uppercase">{hex}</span>
      <ChevronDown className="h-4 w-4 flex-none text-slate-400" />
    </button>
  );
}
