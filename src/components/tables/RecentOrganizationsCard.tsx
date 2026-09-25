import { MoreHorizontal } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { OrgLogo } from "@/components/common/OrgLogo";
import type { StatusTone } from "@/lib/types";
import { orgStatusTone, type RecentOrganization } from "@/lib/data/platformAdmin";

const statusDotStyles: Partial<Record<StatusTone, string>> = {
  success: "bg-emerald-500 text-emerald-600",
  danger: "bg-rose-500 text-rose-600",
};

export function RecentOrganizationsCard({ organizations }: { organizations: RecentOrganization[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Recent Organizations" action={<ViewAllLink />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Organization Name</th>
              <th className="py-3 pr-3 font-medium">Admin</th>
              <th className="py-3 pr-3 font-medium">Plan</th>
              <th className="py-3 pr-3 font-medium">Active Learners</th>
              <th className="py-3 pr-3 font-medium">Status</th>
              <th className="py-3 pr-3 font-medium">Created</th>
              <th className="w-10 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {organizations.map((org) => {
              const dotClass = statusDotStyles[orgStatusTone[org.status]] ?? statusDotStyles.success!;
              const [dotColor, textColor] = dotClass.split(" ");
              return (
                <tr key={org.id} className="hover:bg-slate-50/60">
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-2.5">
                      <OrgLogo code={org.code} name={org.name} size="sm" />
                      <span className="font-medium text-ink-900">{org.name}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-3 text-slate-600">{org.admin}</td>
                  <td className="py-3 pr-3 text-slate-600">{org.plan}</td>
                  <td className="py-3 pr-3 text-slate-600">{org.activeLearners}</td>
                  <td className="py-3 pr-3">
                    <span className={`flex items-center gap-1.5 ${textColor}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
                      {org.status}
                    </span>
                  </td>
                  <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{org.created}</td>
                  <td className="py-3">
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                      aria-label={`Actions for ${org.name}`}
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
    </Card>
  );
}
