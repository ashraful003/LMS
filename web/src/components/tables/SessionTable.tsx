"use client";

import { useState } from "react";
import { MoreHorizontal, CalendarCheck } from "lucide-react";
import { Avatar } from "@/components/common/Avatar";
import { Badge } from "@/components/common/Badge";
import type { Session } from "@/lib/data/sessions";

export function SessionTable({ rows }: { rows: Session[] }) {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const allSelected = selected.size > 0 && selected.size === rows.length;

  function toggleAll() {
    setSelected(allSelected ? new Set() : new Set(rows.map((r) => r.id)));
  }

  function toggleOne(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[1080px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="w-10 py-3">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleAll}
                className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
              />
            </th>
            <th className="py-3 pr-3 font-medium">Session Title</th>
            <th className="py-3 pr-3 font-medium">Course</th>
            <th className="py-3 pr-3 font-medium">Trainer</th>
            <th className="py-3 pr-3 font-medium">Date &amp; Time</th>
            <th className="py-3 pr-3 font-medium">Format</th>
            <th className="py-3 pr-3 font-medium">Enrolled</th>
            <th className="py-3 pr-3 font-medium">Attendance</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((session) => (
            <tr key={session.id} className="hover:bg-slate-50/60">
              <td className="py-3">
                <input
                  type="checkbox"
                  checked={selected.has(session.id)}
                  onChange={() => toggleOne(session.id)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
              </td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 flex-none items-center justify-center rounded-lg ${
                      session.status === "Completed" ? "bg-emerald-50 text-emerald-600" : "bg-violet-50 text-violet-600"
                    }`}
                  >
                    <CalendarCheck className="h-4 w-4" />
                  </span>
                  <span className="font-medium text-ink-900">{session.title}</span>
                </div>
              </td>
              <td className="py-3 pr-3 text-slate-600">{session.course}</td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2">
                  <Avatar name={session.trainer} size="sm" />
                  <span className="text-slate-600">{session.trainer}</span>
                </div>
              </td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-600">
                {session.date}
                <span className="block text-xs text-slate-400">{session.time}</span>
              </td>
              <td className="py-3 pr-3">
                <Badge label={session.format} tone={session.format === "Virtual" ? "info" : "warning"} withDot={false} />
              </td>
              <td className="py-3 pr-3 text-slate-600">{session.enrolled}</td>
              <td className="py-3 pr-3 text-slate-600">{session.attendance}</td>
              <td className="py-3 pr-3">
                <Badge label={session.status} tone={session.statusTone} />
              </td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${session.title}`}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
