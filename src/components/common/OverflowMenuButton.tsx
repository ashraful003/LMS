import { MoreHorizontal } from "lucide-react";

export function OverflowMenuButton({ label = "More options" }: { label?: string }) {
  return (
    <button
      type="button"
      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
      aria-label={label}
    >
      <MoreHorizontal className="h-4 w-4" />
    </button>
  );
}
