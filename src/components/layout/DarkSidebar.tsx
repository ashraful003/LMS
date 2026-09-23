"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, ChevronRight, HelpCircle, Sparkles, X, GraduationCap } from "lucide-react";
import { trainingNav } from "@/lib/nav-training";
import { cn } from "@/lib/utils";

interface DarkSidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

function OrgSwitcher() {
  return (
    <button
      type="button"
      className="flex w-full items-center gap-3 rounded-xl bg-white/5 px-3 py-3 text-left hover:bg-white/10"
    >
      <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-white/10 text-white">
        <Building2 className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-white">ABC Textiles Ltd.</span>
        <span className="block truncate text-xs text-slate-400">Organization Admin</span>
        <span className="block truncate text-xs text-slate-400">HR-L&amp;D</span>
      </span>
      <ChevronRight className="h-4 w-4 flex-none text-slate-500" />
    </button>
  );
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  // Several items share a placeholder href (see nav-training.ts); only the first
  // one for a given href should ever render as active for that route.
  const firstMatchIndex = trainingNav.findIndex((item) => item.href === pathname);

  return (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
      {trainingNav.map((item, index) => {
        const isActive = index === firstMatchIndex;
        const Icon = item.icon;
        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive ? "bg-brand-600 text-white shadow-sm" : "text-slate-300 hover:bg-white/5 hover:text-white",
            )}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon className="h-[18px] w-[18px] flex-none" />
            <span className="truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarBottom() {
  return (
    <div className="flex-none px-3 pb-4">
      <button
        type="button"
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
      >
        <HelpCircle className="h-[18px] w-[18px] flex-none" />
        Help &amp; Support
      </button>
      <div className="mt-3 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 p-4 text-white">
        <Sparkles className="h-5 w-5 text-brand-200" />
        <p className="mt-2 text-sm font-semibold leading-snug">
          Empower your people
          <br />
          to build a better tomorrow.
        </p>
      </div>
    </div>
  );
}

export function DarkSidebar({ mobileOpen, onClose }: DarkSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[var(--sidebar-width)] flex-none flex-col bg-ink-900 lg:flex">
        <div className="flex h-16 flex-none items-center gap-2.5 px-5">
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-brand-600 text-white">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold text-white">Proshikhon</span>
            <span className="block text-[11px] font-medium tracking-wide text-slate-400">
              Learn &middot; Grow &middot; Perform
            </span>
          </span>
        </div>
        <div className="px-3 pb-2">
          <OrgSwitcher />
        </div>
        <NavLinks pathname={pathname} />
        <SidebarBottom />
      </aside>

      {/* Mobile drawer */}
      <div className={cn("fixed inset-0 z-40 lg:hidden", mobileOpen ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!mobileOpen}>
        <div
          className={cn("absolute inset-0 bg-black/50 transition-opacity", mobileOpen ? "opacity-100" : "opacity-0")}
          onClick={onClose}
        />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-ink-900 shadow-popover transition-transform duration-200",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex h-16 flex-none items-center justify-between px-5">
            <span className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-brand-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold text-white">Proshikhon</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="px-3 pb-2">
            <OrgSwitcher />
          </div>
          <NavLinks pathname={pathname} onNavigate={onClose} />
          <SidebarBottom />
        </aside>
      </div>
    </>
  );
}
