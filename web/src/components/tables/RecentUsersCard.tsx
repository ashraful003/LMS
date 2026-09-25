import { MoreHorizontal } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Avatar } from "@/components/common/Avatar";
import type { TeamMember } from "@/lib/data/organizationDetail";

export function RecentUsersCard({ members }: { members: TeamMember[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Recent Users (Team Members)" action={<ViewAllLink />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Name</th>
              <th className="py-3 pr-3 font-medium">Email</th>
              <th className="py-3 pr-3 font-medium">Role</th>
              <th className="py-3 pr-3 font-medium">Department</th>
              <th className="py-3 pr-3 font-medium">Status</th>
              <th className="py-3 pr-3 font-medium">Last Active</th>
              <th className="w-10 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {members.map((member) => (
              <tr key={member.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={member.name} size="sm" />
                    <span className="font-medium text-ink-900">{member.name}</span>
                  </div>
                </td>
                <td className="py-3 pr-3 text-slate-600">{member.email}</td>
                <td className="py-3 pr-3 text-slate-600">{member.role}</td>
                <td className="py-3 pr-3 text-slate-600">{member.department}</td>
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-1.5 text-emerald-600">
                    <span className="h-1.5 w-1.5 flex-none rounded-full bg-emerald-500" />
                    {member.status}
                  </span>
                </td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{member.lastActive}</td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${member.name}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
