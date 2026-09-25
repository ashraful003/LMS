"use client";

import { useState, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

interface AppShellProps {
  screenLabel: string;
  children: ReactNode;
  /** A few reference screens (e.g. Trainers) drop the header's title/badge. */
  showHeaderTitle?: boolean;
  searchPlaceholder?: string;
  /** Selects the sidebar's nav array, e.g. "platform" for the Platform Admin sidebar. */
  navVariant?: "org" | "platform";
  /** Overrides the sidebar's default footer callout [title, subtitle]. */
  sidebarFooter?: [string, string];
  /** Overrides the header's default "Organization Dashboard" title. */
  headerTitle?: string;
  /** Overrides the header's default "Organization Admin / HR-L&D — {screenLabel}" badge. */
  headerBadge?: string;
  /** Overrides the default signed-in user shown at the top right. */
  user?: { name: string; org: string };
}

export function AppShell({
  screenLabel,
  children,
  showHeaderTitle,
  searchPlaceholder,
  navVariant,
  sidebarFooter,
  headerTitle,
  headerBadge,
  user,
}: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} navVariant={navVariant} footer={sidebarFooter} />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Header
          screenLabel={screenLabel}
          onMenuClick={() => setMobileOpen(true)}
          showTitle={showHeaderTitle}
          searchPlaceholder={searchPlaceholder}
          title={headerTitle}
          badgeText={headerBadge}
          user={user}
        />
        <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5">{children}</div>
        </main>
        <footer className="border-t border-slate-100 px-4 py-4 text-center text-sm text-slate-400 sm:px-6">
          © 2024 Proshikhon. All rights reserved.
          <span className="mt-1 block text-xs text-slate-300 sm:mt-0 sm:inline sm:before:mx-2 sm:before:content-['·']">
            Learn &middot; Grow &middot; Perform
          </span>
        </footer>
      </div>
    </div>
  );
}
