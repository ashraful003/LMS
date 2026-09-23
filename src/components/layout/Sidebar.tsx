"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Heart } from "lucide-react";
import { primaryNav } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

function NavLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
      {primaryNav.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-brand-50 text-brand-700"
                : "text-slate-600 hover:bg-slate-50 hover:text-ink-900",
            )}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon className={cn("h-[18px] w-[18px] flex-none", isActive ? "text-brand-600" : "text-slate-400")} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarFooter() {
  return (
    <div className="m-3 rounded-xl bg-gradient-to-br from-brand-700 to-brand-900 p-4 text-white">
      <Heart className="h-5 w-5 text-brand-200" />
      <p className="mt-2 text-sm font-semibold leading-snug">
        People develop people.
        <br />
        Together.
      </p>
      <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-[11px] text-brand-200">
        <span className="font-semibold text-white">Proshikhon</span>
        <span>Learn &middot; Grow &middot; Perform</span>
      </div>
    </div>
  );
}

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[var(--sidebar-width)] flex-none flex-col border-r border-slate-100 bg-white lg:flex">
        <div className="flex h-16 flex-none items-center border-b border-slate-100 px-5">
          <Logo />
        </div>
        <NavLinks pathname={pathname} />
        <SidebarFooter />
      </aside>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!mobileOpen}
      >
        <div
          className={cn(
            "absolute inset-0 bg-ink-900/40 transition-opacity",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
          onClick={onClose}
        />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-white shadow-popover transition-transform duration-200",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex h-16 flex-none items-center justify-between border-b border-slate-100 px-5">
            <Logo />
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <NavLinks pathname={pathname} onNavigate={onClose} />
          <SidebarFooter />
        </aside>
      </div>
    </>
  );
}
