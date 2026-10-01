"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { primaryNav, type NavItem } from "@/lib/nav";
import { platformNav } from "@/lib/platformNav";
import { learnerNav, trainerNav } from "@/lib/sharedNav";
import { cn } from "@/lib/utils";
import { Logo, ProshikhonCapMark } from "./Logo";

export type NavVariant = "org" | "platform" | "learner" | "trainer";

const navByVariant: Record<NavVariant, NavItem[]> = {
  org: primaryNav,
  platform: platformNav,
  learner: learnerNav,
  trainer: trainerNav,
};

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
  navVariant?: NavVariant;
  footer?: [string, string];
}

function NavLinks({ items, pathname, onNavigate }: { items: NavItem[]; pathname: string; onNavigate?: () => void }) {
  return (
    <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
      {items.map((item) => {
        const isActive = pathname === item.href || (!item.exact && pathname.startsWith(`${item.href}/`));
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-all",
              isActive
                ? "bg-[#1a5cff] font-semibold text-white shadow-sm"
                : "text-[#334155] hover:bg-slate-50 hover:text-[#0f1b3d]",
            )}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon className={cn("h-[18px] w-[18px] flex-none", isActive ? "text-white" : "text-[#64748b]")} />
            <span className="flex-1 truncate">{item.label}</span>
            {item.badge !== undefined && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[11px] font-semibold text-white">
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarFooter({ footer, navVariant }: { footer: [string, string]; navVariant?: NavVariant }) {
  const [title, subtitle] = footer;

  if (title.includes("Better learning")) {
    return (
      <div className="mt-auto p-3">
        <div className="relative overflow-hidden rounded-2xl border border-[#dce8fc] bg-[#e9f2fe] p-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/platform-hero-bg.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-bottom opacity-85"
          />
          <div className="relative z-10">
            <p className="text-[13px] font-bold leading-snug text-[#0f1b3d]">{title}</p>
            <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{subtitle}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-center gap-2 text-[11.5px] font-semibold text-[#1a5cff]">
          <span>Learn</span>
          <span>·</span>
          <span>Grow</span>
          <span>·</span>
          <span>Perform</span>
        </div>
      </div>
    );
  }

  if (navVariant === "platform" || title.includes("Empowering People")) {
    return (
      <div className="relative mt-auto overflow-hidden p-5 pt-12">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/platform-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-bottom opacity-85"
        />
        <div className="relative z-10">
          <h4 className="text-[17px] font-extrabold leading-[1.2] tracking-tight text-[#0f1b3d]">
            Empowering<br />
            People<br />
            Building<br />
            Brighter Tomorrows
          </h4>
          <p className="mt-3 text-[11px] font-semibold text-[#1a5cff]">
            {subtitle}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative m-3 overflow-hidden rounded-2xl border border-[#dce8fc] bg-[#e9f2fe] p-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/platform-hero-bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-right opacity-90"
      />
      <div className="relative z-10">
        <p className="max-w-[155px] text-[13px] font-bold leading-snug text-[#0f1b3d]">{title}</p>
        <div className="mt-7 flex items-center gap-2">
          <ProshikhonCapMark className="h-7 w-7" />
          <span className="leading-none">
            <span className="block text-[15px] font-extrabold tracking-tight text-[#0f1b3d]">Proshikhon</span>
            <span className="mt-0.5 block text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#2563eb]">
              {subtitle}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

export function Sidebar({
  mobileOpen,
  onClose,
  navVariant = "org",
  footer = ["Building a smarter workforce together.", "Learn · Grow · Perform"],
}: SidebarProps) {
  const pathname = usePathname();
  const items = navByVariant[navVariant];

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-[var(--sidebar-width)] flex-none flex-col border-r border-slate-100 bg-white lg:flex">
        <div className="flex h-16 flex-none items-center px-5">
          <Logo />
        </div>
        <NavLinks items={items} pathname={pathname} />
        <SidebarFooter footer={footer} navVariant={navVariant} />
      </aside>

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
          <SidebarFooter footer={footer} navVariant={navVariant} />
        </aside>
      </div>
    </>
  );
}
