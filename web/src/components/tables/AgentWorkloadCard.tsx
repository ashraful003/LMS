import { MoreHorizontal, Star } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Avatar } from "@/components/common/Avatar";
import { agentAvailabilityTone, type AgentWorkloadRow } from "@/lib/data/supportSessions";

export function AgentWorkloadCard({ rows }: { rows: AgentWorkloadRow[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Agent Workload" action={<ViewAllLink label="View All" />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Agent</th>
              <th className="py-3 pr-3 font-medium">Assigned Sessions</th>
              <th className="py-3 pr-3 font-medium">Resolved Today</th>
              <th className="py-3 pr-3 font-medium">Avg. Rating</th>
              <th className="py-3 pr-3 font-medium">Availability</th>
              <th className="w-10 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((agent) => (
              <tr key={agent.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={agent.name} size="sm" />
                    <span className="font-medium text-ink-900">{agent.name}</span>
                  </div>
                </td>
                <td className="py-3 pr-3 text-slate-600">{agent.assignedSessions}</td>
                <td className="py-3 pr-3 text-slate-600">{agent.resolvedToday}</td>
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-1 font-medium text-ink-900">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {agent.avgRating.toFixed(1)}
                  </span>
                </td>
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-1.5 whitespace-nowrap text-slate-600">
                    <span className={`h-1.5 w-1.5 flex-none rounded-full ${agentAvailabilityTone[agent.availability]}`} />
                    {agent.availability}
                  </span>
                </td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${agent.name}`}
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
