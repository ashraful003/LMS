"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Heart } from "lucide-react";
import { primaryNav, type NavItem } from "@/lib/nav";
import { platformNav } from "@/lib/platformNav";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
  /**
   * Selects which nav array to render. A plain string (rather than a NavItem[] prop)
   * so a Server Component parent can pick the variant without serializing Lucide
   * icon components across the client boundary.
   */
  navVariant?: "org" | "platform";
  /** Overrides the default footer callout text (title, then subtitle). */
  footer?: [string, string];
}

function NavLinks({ items, pathname, onNavigate }: { items: NavItem[]; pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
      {items.map((item) => {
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

function SidebarFooter({ footer }: { footer: [string, string] }) {
  const [title, subtitle] = footer;
  return (
    <div className="m-3 rounded-xl bg-gradient-to-br from-brand-700 to-brand-900 p-4 text-white">
      <Heart className="h-5 w-5 text-brand-200" />
      <p className="mt-2 text-sm font-semibold leading-snug">{title}</p>
      <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3 text-[11px] text-brand-200">
        <span className="font-semibold text-white">Proshikhon</span>
        <span>{subtitle}</span>
      </div>
    </div>
  );
}

export function Sidebar({ mobileOpen, onClose, navVariant = "org", footer = ["People develop people. Together.", "Learn · Grow · Perform"] }: SidebarProps) {
  const pathname = usePathname();
  const items = navVariant === "platform" ? platformNav : primaryNav;

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[var(--sidebar-width)] flex-none flex-col border-r border-slate-100 bg-white lg:flex">
        <div className="flex h-16 flex-none items-center border-b border-slate-100 px-5">
          <Logo />
        </div>
        <NavLinks items={items} pathname={pathname} />
        <SidebarFooter footer={footer} />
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
          <NavLinks items={items} pathname={pathname} onNavigate={onClose} />
          <SidebarFooter footer={footer} />
        </aside>
      </div>
    </>
  );
}
