"use client";

import { useState } from "react";
import { MoreHorizontal, Star } from "lucide-react";
import { Avatar } from "@/components/common/Avatar";
import { Badge } from "@/components/common/Badge";
import { trainerTypeBadgeTone, type Trainer } from "@/lib/data/trainers";

export function TrainerTable({ rows }: { rows: Trainer[] }) {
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
      <table className="w-full min-w-[960px] border-collapse text-sm">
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
            <th className="py-3 pr-3 font-medium">Trainer Name</th>
            <th className="py-3 pr-3 font-medium">Type</th>
            <th className="py-3 pr-3 font-medium">Expertise</th>
            <th className="py-3 pr-3 font-medium">Assigned Courses</th>
            <th className="py-3 pr-3 font-medium">Upcoming Sessions</th>
            <th className="py-3 pr-3 font-medium">Rating</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((trainer) => (
            <tr key={trainer.id} className="hover:bg-slate-50/60">
              <td className="py-3">
                <input
                  type="checkbox"
                  checked={selected.has(trainer.id)}
                  onChange={() => toggleOne(trainer.id)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
              </td>
              <td className="py-3 pr-3">
                <div className="flex items-center gap-2.5">
                  <Avatar name={trainer.name} size="sm" />
                  <div className="min-w-0">
                    <p className="font-medium text-ink-900">{trainer.name}</p>
                    <p className="truncate text-xs text-slate-500">{trainer.title}</p>
                  </div>
                </div>
              </td>
              <td className="py-3 pr-3">
                <Badge label={trainer.type} tone={trainerTypeBadgeTone[trainer.type]} withDot={false} />
              </td>
              <td className="py-3 pr-3 text-slate-600">
                {trainer.expertise.map((e) => (
                  <span key={e} className="block leading-snug">
                    {e}
                  </span>
                ))}
              </td>
              <td className="py-3 pr-3 text-slate-600">{trainer.assignedCourses}</td>
              <td className="py-3 pr-3 text-slate-600">{trainer.upcomingSessions}</td>
              <td className="py-3 pr-3">
                <span className="flex items-center gap-1 font-medium text-ink-900">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {trainer.rating.toFixed(1)}
                </span>
              </td>
              <td className="py-3 pr-3">
                <Badge label={trainer.status} tone={trainer.statusTone} />
              </td>
              <td className="py-3">
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                  aria-label={`Actions for ${trainer.name}`}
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
