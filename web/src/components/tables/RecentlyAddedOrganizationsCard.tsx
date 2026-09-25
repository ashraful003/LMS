import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { OrgLogo } from "@/components/common/OrgLogo";
import { PlanBadge } from "@/components/common/PlanBadge";
import { tenantStatusTone, type RecentlyAddedOrganization } from "@/lib/data/platformOrganizations";
import type { StatusTone } from "@/lib/types";

const dotColors: Record<StatusTone, string> = {
  success: "bg-emerald-500 text-emerald-600",
  warning: "bg-amber-500 text-amber-600",
  danger: "bg-rose-500 text-rose-600",
  info: "bg-blue-500 text-blue-600",
  neutral: "bg-slate-400 text-slate-500",
};

export function RecentlyAddedOrganizationsCard({ organizations }: { organizations: RecentlyAddedOrganization[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Recently Added Organizations" action={<ViewAllLink />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Organization Name</th>
              <th className="py-3 pr-3 font-medium">Admin</th>
              <th className="py-3 pr-3 font-medium">Plan</th>
              <th className="py-3 pr-3 font-medium">Added Date</th>
              <th className="py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {organizations.map((org) => {
              const [dotColor, textColor] = dotColors[tenantStatusTone[org.status]].split(" ");
              return (
                <tr key={org.id} className="hover:bg-slate-50/60">
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-2.5">
                      <OrgLogo code={org.code} name={org.name} size="sm" />
                      <span className="font-medium text-ink-900">{org.name}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-3 text-slate-600">{org.admin}</td>
                  <td className="py-3 pr-3">
                    <PlanBadge plan={org.plan} />
                  </td>
                  <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{org.addedDate}</td>
                  <td className="py-3">
                    <span className={`flex items-center gap-1.5 ${textColor}`}>
                      <span className={`h-1.5 w-1.5 flex-none rounded-full ${dotColor}`} />
                      {org.status}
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
