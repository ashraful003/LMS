"use client";

import { useState } from "react";
import { MoreHorizontal, Users2, Target, Mail, Smartphone } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { ProgressBar } from "@/components/common/ProgressBar";
import { announcementStatusTone, type Announcement, type AnnouncementChannel } from "@/lib/data/announcements";

const channelIcon: Record<AnnouncementChannel, typeof Mail> = {
  Email: Mail,
  "Email + In-App": Mail,
  "In-App": Smartphone,
};

export function AnnouncementTable({ rows }: { rows: Announcement[] }) {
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
            <th className="py-3 pr-3 font-medium">Announcement Title</th>
            <th className="py-3 pr-3 font-medium">Audience</th>
            <th className="py-3 pr-3 font-medium">Channel</th>
            <th className="py-3 pr-3 font-medium">Publish Date</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="py-3 pr-3 font-medium">Engagement</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((item) => {
            const ChannelIcon = channelIcon[item.channel];
            return (
              <tr key={item.id} className="hover:bg-slate-50/60">
                <td className="py-3">
                  <input
                    type="checkbox"
                    checked={selected.has(item.id)}
                    onChange={() => toggleOne(item.id)}
                    className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                  />
                </td>
                <td className="py-3 pr-3 font-medium text-ink-900">{item.title}</td>
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    {item.audience === "Managers" ? (
                      <Target className="h-3.5 w-3.5 flex-none text-slate-400" />
                    ) : (
                      <Users2 className="h-3.5 w-3.5 flex-none text-slate-400" />
                    )}
                    {item.audience}
                  </span>
                </td>
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-1.5 text-slate-600">
                    <ChannelIcon className="h-3.5 w-3.5 flex-none text-slate-400" />
                    {item.channel}
                  </span>
                </td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-600">{item.publishDate}</td>
                <td className="py-3 pr-3">
                  <Badge label={item.status} tone={announcementStatusTone[item.status]} />
                </td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2">
                    <span className="w-9 flex-none font-medium text-ink-900">{item.engagement}%</span>
                    <ProgressBar value={item.engagement} tone="info" className="w-20" />
                  </div>
                </td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${item.title}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
