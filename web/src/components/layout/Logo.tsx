import Link from "next/link";
import { GraduationCap } from "lucide-react";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/dashboard" className={className}>
      <span className="flex items-center gap-2.5">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
          <GraduationCap className="h-5 w-5" />
        </span>
        <span className="leading-tight">
          <span className="block text-lg font-bold text-ink-900">Proshikhon</span>
          <span className="block text-[11px] font-medium tracking-wide text-slate-400">
            Learn &middot; Grow &middot; Perform
          </span>
        </span>
      </span>
    </Link>
  );
}
