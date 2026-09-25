"use client";

import { useState } from "react";
import { Menu, Bell, HelpCircle, ChevronDown } from "lucide-react";
import { SearchInput } from "@/components/common/SearchInput";
import { Avatar } from "@/components/common/Avatar";

interface HeaderProps {
  screenLabel: string;
  onMenuClick: () => void;
  /** Some reference screens (e.g. Trainers) drop the title/badge and just show search. */
  showTitle?: boolean;
  searchPlaceholder?: string;
  /** Overrides the default "Organization Dashboard" title, e.g. "Platform Dashboard". */
  title?: string;
  /** Overrides the default "Organization Admin / HR-L&D — {screenLabel}" badge text. */
  badgeText?: string;
  /** Overrides the default signed-in user shown at the top right. */
  user?: { name: string; org: string };
}

const defaultUser = {
  name: "HR-L&D Manager",
  org: "Acme Corp",
};

export function Header({ screenLabel, onMenuClick, showTitle = true, searchPlaceholder, title, badgeText, user }: HeaderProps) {
  const currentUser = user ?? defaultUser;
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 flex-none items-center gap-3 border-b border-slate-100 bg-white/95 px-4 backdrop-blur sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        className="flex h-9 w-9 flex-none items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {showTitle && (
        <div className="hidden flex-none items-center gap-3 md:flex">
          <h1 className="text-base font-semibold text-ink-900">{title ?? "Organization Dashboard"}</h1>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
            {badgeText ?? `Organization Admin / HR-L&D — ${screenLabel}`}
          </span>
        </div>
      )}

      <SearchInput
        placeholder={searchPlaceholder ?? "Search employees, courses, departments, or anything..."}
        shortcut="⌘K"
        containerClassName="max-w-md"
      />

      <div className="ml-auto flex flex-none items-center gap-1.5 sm:gap-3">
        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-semibold text-white">
            3
          </span>
        </button>
        <button
          type="button"
          className="hidden h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 sm:flex"
          aria-label="Help"
        >
          <HelpCircle className="h-5 w-5" />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 hover:bg-slate-50"
          >
            <Avatar name={currentUser.name} />
            <span className="hidden text-left leading-tight sm:block">
              <span className="block text-sm font-semibold text-ink-900">{currentUser.name}</span>
              <span className="block text-xs text-slate-400">{currentUser.org}</span>
            </span>
            <ChevronDown className="hidden h-4 w-4 text-slate-400 sm:block" />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full z-40 mt-2 w-44 rounded-lg border border-slate-100 bg-white py-1.5 shadow-popover">
              <button className="block w-full px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50">
                Profile
              </button>
              <button className="block w-full px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50">
                Settings
              </button>
              <button className="block w-full px-3 py-2 text-left text-sm text-rose-600 hover:bg-slate-50">
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
