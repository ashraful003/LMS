"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { BellOff } from "lucide-react";
import { SharedShell } from "@/components/layout/SharedShell";
import { ToastProvider } from "@/components/learner/kit";
import { LearnerNotifications } from "@/components/learner/screens/LearnerNotifications";
import { PeopleIcon } from "@/components/auth/FilledIcons";
import {
  ArchiveSolid,
  BellSolid,
  BoltSolid,
  BookSolid,
  CalendarSolid,
  ChatSolid,
  CheckSolid,
  DocumentSolid,
  EnvelopeSolid,
  FunnelSolid,
  GearSolid,
  GraduationCapSolid,
  KebabIcon,
  ListSolid,
  MegaphoneSolid,
  TrophySolid,
  type IconProps,
} from "@/components/layout/learner/LearnerIcons";
import { useSession } from "@/components/providers/SessionProvider";
import {
  notificationCategories,
  notificationsByRole,
  type AppNotification,
  type NotificationCategory,
  type NotificationKind,
} from "@/lib/data/sharedNotifications";
import type { AccountSettingsResponse } from "@/lib/accountSettings";
import type { Role } from "@/lib/session";
import { cn } from "@/lib/utils";

const NAVY = "text-[#0d1b52]";

type Glyph = (props: IconProps) => JSX.Element;

const kindStyles: Record<NotificationKind, { icon: Glyph; color: string; bg: string }> = {
  announcement: { icon: MegaphoneSolid, color: "text-[#1a5cff]", bg: "bg-[#e3ecfd]" },
  course: { icon: GraduationCapSolid, color: "text-[#1a5cff]", bg: "bg-[#e3ecfd]" },
  assignment: { icon: DocumentSolid, color: "text-[#22a55a]", bg: "bg-[#e1f5e9]" },
  certificate: { icon: TrophySolid, color: "text-[#f0a30a]", bg: "bg-[#fdf1d8]" },
  message: { icon: ChatSolid, color: "text-[#7c3aed]", bg: "bg-[#efe7fd]" },
  exam: { icon: CalendarSolid, color: "text-[#ef4444]", bg: "bg-[#fde6e6]" },
  system: { icon: GearSolid, color: "text-[#5b6479]", bg: "bg-[#eceef3]" },
  suggestion: { icon: BookSolid, color: "text-[#1a5cff]", bg: "bg-[#e3ecfd]" },
  welcome: { icon: PeopleIcon as Glyph, color: "text-[#7c3aed]", bg: "bg-[#efe7fd]" },
  alert: { icon: BellSolid, color: "text-[#f0a30a]", bg: "bg-[#fdf1d8]" },
};

type FilterId = "all" | "unread" | NotificationCategory;

function UnreadDot({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8" fill="#1a5cff" />
    </svg>
  );
}

const filterIcons: Record<FilterId, Glyph> = {
  all: ListSolid,
  unread: UnreadDot,
  announcements: MegaphoneSolid,
  courses: BookSolid,
  assignments: DocumentSolid,
  exams: CalendarSolid,
  system: GearSolid,
};

export default function NotificationsPage() {
  const { role, isSignedIn } = useSession();
  // The session is restored on the first client render (signed-out visitors are sent to /login),
  // so wait for it instead of guessing a role: no flash of the wrong screen, no wrong-role requests.
  if (!isSignedIn) return null;
  // Learners get the Learner Web notifications screen; other roles keep their own.
  if (role === "learner") {
    return (
      <ToastProvider>
        <SharedShell>
          <LearnerNotifications />
        </SharedShell>
      </ToastProvider>
    );
  }
  return (
    <SharedShell>
      <NotificationsContent key={role} role={role} />
    </SharedShell>
  );
}

function NotificationsContent({ role }: { role: Role }) {
  const [items, setItems] = useState<AppNotification[]>(() => notificationsByRole[role]);
  const [archived, setArchived] = useState<AppNotification[]>([]);
  const [filter, setFilter] = useState<FilterId>("all");
  const [showArchived, setShowArchived] = useState(false);
  const [menuFor, setMenuFor] = useState<string | null>(null);

  const unread = useMemo(() => {
    const counts: Record<FilterId, number> = { all: 0, unread: 0, announcements: 0, courses: 0, assignments: 0, exams: 0, system: 0 };
    for (const n of items) {
      if (!n.unread) continue;
      counts.all++;
      counts.unread++;
      counts[n.category]++;
    }
    return counts;
  }, [items]);

  const filters: { id: FilterId; label: string }[] = [{ id: "all", label: "All" }, { id: "unread", label: "Unread" }, ...notificationCategories];

  const visible = (showArchived ? archived : items).filter((n) => {
    if (showArchived || filter === "all") return true;
    if (filter === "unread") return n.unread;
    return n.category === filter;
  });

  function markAllRead() {
    setItems((list) => list.map((n) => ({ ...n, unread: false })));
  }

  function toggleRead(id: string) {
    setItems((list) => list.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n)));
    setMenuFor(null);
  }

  function archive(id: string) {
    const target = items.find((n) => n.id === id);
    if (target) {
      setItems((list) => list.filter((n) => n.id !== id));
      setArchived((list) => [{ ...target, unread: false }, ...list]);
    }
    setMenuFor(null);
  }

  function selectFilter(id: FilterId) {
    setFilter(id);
    setShowArchived(false);
  }

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className={cn("text-[36px] font-extrabold leading-tight tracking-tight", NAVY)}>Notifications</h1>
          <p className="mt-1 text-base text-[#4b5a7a]">Stay updated with the latest activities, announcements, and important information.</p>
        </div>
        <button
          type="button"
          onClick={markAllRead}
          disabled={unread.all === 0}
          className="flex h-11 flex-none items-center gap-2.5 self-start rounded-md border border-[#1a5cff] bg-white px-5 text-base font-medium text-[#1a3fb8] hover:bg-[#eef3ff] disabled:cursor-not-allowed disabled:opacity-50 sm:mt-2"
        >
          <CheckSolid className="h-5 w-5 text-[#1a5cff]" />
          Mark All as Read
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto border-b border-[#e3e9f5] no-scrollbar" role="tablist" aria-label="Notification categories">
        {filters.map((f) => {
          const active = !showArchived && filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectFilter(f.id)}
              className={cn(
                "-mb-px flex-none whitespace-nowrap border-b-[3px] px-5 py-3 text-base transition-colors",
                active ? "border-[#1a5cff] font-semibold text-[#1a3fb8]" : "border-transparent text-[#3d4b6b] hover:text-[#0d1b52]",
              )}
            >
              {f.label}
              {f.id !== "all" && ` (${unread[f.id]})`}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_330px]">
        <section className="min-w-0 overflow-hidden rounded-lg border border-[#e3e9f5] bg-white shadow-[0_1px_3px_rgba(13,27,82,0.05)]">
          {showArchived && (
            <div className="flex items-center justify-between border-b border-[#e3e9f5] bg-[#f5f8ff] px-5 py-3 text-sm">
              <span className={cn("font-semibold", NAVY)}>Archived notifications</span>
              <button type="button" onClick={() => setShowArchived(false)} className="font-medium text-[#1a5cff] hover:underline">
                Back to inbox
              </button>
            </div>
          )}
          {visible.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-16 text-center">
              <BellOff className="h-10 w-10 text-[#b9cdf5]" />
              <p className={cn("mt-3 font-semibold", NAVY)}>You&apos;re all caught up</p>
              <p className="mt-1 text-sm text-[#4b5a7a]">No notifications in this view.</p>
            </div>
          ) : (
            <ul className="divide-y divide-[#e9eef7]">
              {visible.map((n) => {
                const { icon: Icon, color, bg } = kindStyles[n.kind];
                return (
                  <li key={n.id} className={cn("relative flex gap-5 px-4 py-4 sm:px-5", n.unread && "bg-[#eef3fe]")}>
                    <span className={cn("flex h-16 w-16 flex-none items-center justify-center rounded-full", bg, color)}>
                      <Icon className="h-8 w-8" cutout="#fff" />
                    </span>
                    <div className="min-w-0 flex-1 pt-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className={cn("text-[17px] font-bold", NAVY)}>{n.title}</p>
                        <div className="flex flex-none items-center gap-4">
                          <span className="text-sm text-[#4b5a7a]">{n.time}</span>
                          <span
                            className={cn("h-3 w-3 rounded-full", n.unread ? "bg-[#1a5cff]" : "bg-transparent")}
                            aria-label={n.unread ? "Unread" : undefined}
                          />
                          {!showArchived && (
                            <button
                              type="button"
                              onClick={() => setMenuFor(menuFor === n.id ? null : n.id)}
                              className="-mr-1 flex h-8 w-6 items-center justify-center rounded-md text-[#3d4b6b] hover:bg-[#e6effd]"
                              aria-label={`Actions for ${n.title}`}
                              aria-expanded={menuFor === n.id}
                            >
                              <KebabIcon className="h-5 w-5" />
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="mt-1 text-base leading-relaxed text-[#3d4b6b]">{n.body}</p>
                    </div>
                    {menuFor === n.id && (
                      <div className="absolute right-4 top-12 z-10 w-44 rounded-lg border border-[#e3e9f5] bg-white py-1.5 shadow-popover">
                        <button type="button" onClick={() => toggleRead(n.id)} className="block w-full px-3 py-2 text-left text-sm text-[#1f2f5c] hover:bg-[#f5f8ff]">
                          Mark as {n.unread ? "read" : "unread"}
                        </button>
                        <button type="button" onClick={() => archive(n.id)} className="block w-full px-3 py-2 text-left text-sm text-[#1f2f5c] hover:bg-[#f5f8ff]">
                          Archive
                        </button>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <aside className="flex flex-col gap-5">
          <SideCard icon={<FunnelSolid className="h-6 w-6 text-[#1a5cff]" />} title="Notification Filters">
            <ul className="space-y-1">
              {filters.map((f) => {
                const Icon = filterIcons[f.id];
                const active = !showArchived && filter === f.id;
                return (
                  <li key={f.id}>
                    <button
                      type="button"
                      onClick={() => selectFilter(f.id)}
                      aria-pressed={active}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-md px-3 py-2.5 text-base",
                        active ? "bg-[#e3ecfd] font-semibold text-[#1a3fb8]" : "text-[#3d4b6b] hover:bg-[#f5f8ff]",
                      )}
                    >
                      <Icon className={cn("h-5 w-5 flex-none", active ? "text-[#1a3fb8]" : "text-[#4b5a7a]")} cutout={active ? "#e3ecfd" : "#fff"} />
                      <span className="flex-1 text-left">{f.id === "all" ? "All Notifications" : f.label}</span>
                      <span className={active ? "text-[#1a3fb8]" : NAVY}>{unread[f.id]}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </SideCard>

          <EmailNotificationsCard />

          <SideCard icon={<BoltSolid className="h-6 w-6 text-[#1a5cff]" />} title="Quick Actions">
            <ul className="space-y-1 text-base font-medium text-[#1a3fb8]">
              <li>
                <button type="button" onClick={markAllRead} className="flex w-full items-center gap-4 rounded-md px-1 py-2 hover:bg-[#f5f8ff]">
                  <CheckSolid className="h-5 w-5 text-[#1a5cff]" />
                  Mark All as Read
                </button>
              </li>
              <li>
                <Link href="/account-settings" className="flex items-center gap-4 rounded-md px-1 py-2 hover:bg-[#f5f8ff]">
                  <GearSolid className="h-5 w-5 text-[#1a5cff]" />
                  Notification Settings
                </Link>
              </li>
              <li>
                <button type="button" onClick={() => setShowArchived(true)} className="flex w-full items-center gap-4 rounded-md px-1 py-2 hover:bg-[#f5f8ff]">
                  <ArchiveSolid className="h-5 w-5 text-[#1a5cff]" />
                  View Archived Notifications{archived.length > 0 && ` (${archived.length})`}
                </button>
              </li>
            </ul>
          </SideCard>
        </aside>
      </div>
    </>
  );
}

function EmailNotificationsCard() {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/account/settings", { cache: "no-store" })
      .then((res) => (res.ok ? (res.json() as Promise<AccountSettingsResponse>) : Promise.reject()))
      .then((data) => {
        if (!cancelled) setEnabled(data.settings.emailNotifications);
      })
      .catch(() => {
        if (!cancelled) setEnabled(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function toggle() {
    if (enabled === null) return;
    const next = !enabled;
    setEnabled(next);
    setSaving(true);
    setError(false);
    try {
      const res = await fetch("/api/account/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailNotifications: next }),
      });
      if (!res.ok) throw new Error();
    } catch {
      setEnabled(!next);
      setError(true);
    } finally {
      setSaving(false);
    }
  }

  const on = enabled ?? true;

  return (
    <section className="rounded-lg border border-[#e3e9f5] bg-white p-5 shadow-[0_1px_3px_rgba(13,27,82,0.05)]">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className={cn("flex items-center gap-3 text-lg font-bold", NAVY)}>
            <EnvelopeSolid className="h-6 w-6 flex-none text-[#1a5cff]" />
            Email Notifications
          </h3>
          <p className="mt-2 text-sm leading-snug text-[#4b5a7a]">Receive important notifications via email.</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label="Email notifications"
          disabled={enabled === null || saving}
          onClick={toggle}
          className={cn("relative mt-1 h-7 w-12 flex-none rounded-full transition-colors disabled:opacity-60", on ? "bg-[#1a5cff]" : "bg-[#8a96ad]")}
        >
          <span className={cn("absolute left-0 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform", on ? "translate-x-6" : "translate-x-1")} />
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-rose-600">Couldn&apos;t save. Please try again.</p>}
    </section>
  );
}

function SideCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-[#e3e9f5] bg-white p-5 shadow-[0_1px_3px_rgba(13,27,82,0.05)]">
      <h3 className={cn("flex items-center gap-3 text-lg font-bold", NAVY)}>
        {icon}
        {title}
      </h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}
