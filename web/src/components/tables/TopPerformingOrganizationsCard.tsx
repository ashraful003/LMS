import { ArrowUp, ArrowDown } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Avatar } from "@/components/common/Avatar";
import type { TopPerformingOrg } from "@/lib/data/globalReports";

export function TopPerformingOrganizationsCard({ organizations }: { organizations: TopPerformingOrg[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Top Performing Organizations" action={<ViewAllLink label="View All" />} className="mb-1" />
        <p className="-mt-3 mb-4 text-sm text-slate-500">Based on completion rate and engagement.</p>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="w-8 py-3 pr-3 font-medium">#</th>
              <th className="py-3 pr-3 font-medium">Organization</th>
              <th className="py-3 pr-3 font-medium">Active Learners</th>
              <th className="py-3 pr-3 font-medium">Completion Rate</th>
              <th className="py-3 pr-3 font-medium">Engagement</th>
              <th className="py-3 pr-3 font-medium">Certificates</th>
              <th className="py-3 font-medium">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {organizations.map((org) => {
              const isUp = org.trend.startsWith("+");
              const TrendIcon = isUp ? ArrowUp : ArrowDown;
              return (
                <tr key={org.rank} className="hover:bg-slate-50/60">
                  <td className="py-2.5 pr-3 text-slate-400">{org.rank}</td>
                  <td className="py-2.5 pr-3">
                    <div className="flex items-center gap-2.5">
                      <Avatar name={org.name} size="sm" />
                      <span className="font-medium text-ink-900">{org.name}</span>
                    </div>
                  </td>
                  <td className="py-2.5 pr-3 text-slate-600">{org.activeLearners.toLocaleString()}</td>
                  <td className="py-2.5 pr-3 text-slate-600">{org.completionRate}%</td>
                  <td className="py-2.5 pr-3 text-slate-600">{org.engagement}</td>
                  <td className="py-2.5 pr-3 text-slate-600">{org.certificates.toLocaleString()}</td>
                  <td className="py-2.5">
                    <span className={`flex items-center gap-1 font-medium ${isUp ? "text-emerald-600" : "text-rose-600"}`}>
                      <TrendIcon className="h-3.5 w-3.5" />
                      {org.trend}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
