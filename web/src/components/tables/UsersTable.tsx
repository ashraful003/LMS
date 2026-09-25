"use client";

import { MoreHorizontal } from "lucide-react";
import { Avatar } from "@/components/common/Avatar";
import { RoleBadge } from "@/components/common/RoleBadge";
import { userStatusTone, type PlatformUser } from "@/lib/data/userOverview";

const dotColors = {
  success: "bg-emerald-500 text-emerald-600",
  neutral: "bg-slate-400 text-slate-500",
  danger: "bg-rose-500 text-rose-600",
} as const;

export function UsersTable({ rows }: { rows: PlatformUser[] }) {
  return (
    <div className="overflow-x-auto px-5 sm:px-6">
      <table className="w-full min-w-[1080px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
            <th className="py-3 pr-3 font-medium">User</th>
            <th className="py-3 pr-3 font-medium">Role</th>
            <th className="py-3 pr-3 font-medium">Organization</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="py-3 pr-3 font-medium">Last Active</th>
            <th className="py-3 pr-3 font-medium">Courses / Activity</th>
            <th className="py-3 pr-3 font-medium">Joined Date</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((user) => {
            const [dotColor, textColor] = dotColors[userStatusTone[user.status] as keyof typeof dotColors].split(" ");
            return (
              <tr key={user.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={user.name} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-ink-900">{user.name}</p>
                      <p className="truncate text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 pr-3">
                  <RoleBadge role={user.role} />
                </td>
                <td className="py-3 pr-3 text-slate-600">{user.organization}</td>
                <td className="py-3 pr-3">
                  <span className={`flex items-center gap-1.5 whitespace-nowrap ${textColor}`}>
                    <span className={`h-1.5 w-1.5 flex-none rounded-full ${dotColor}`} />
                    {user.status}
                  </span>
                </td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{user.lastActive}</td>
                <td className="py-3 pr-3 text-slate-600">{user.coursesActivity}</td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{user.joinedDate}</td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${user.name}`}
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
