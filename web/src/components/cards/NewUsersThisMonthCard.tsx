import { ArrowRight, Users2, UserPlus2, UserCheck2 } from "lucide-react";
import { Card } from "@/components/common/Card";
import { BarChart } from "@/components/charts/BarChart";

interface NewUsersThisMonthCardProps {
  data: { label: string; value: number }[];
  newUsersValue: string;
  newUsersTrend: string;
  invitedByAdmins: string;
  selfRegistrations: string;
}

export function NewUsersThisMonthCard({ data, newUsersValue, newUsersTrend, invitedByAdmins, selfRegistrations }: NewUsersThisMonthCardProps) {
  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-ink-900">New Users This Month</h3>
          <p className="text-sm text-slate-500">Track new user sign-ups and invitations over time.</p>
        </div>
        <button type="button" className="flex flex-none items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700">
          View Full Report
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <BarChart data={data} color="#3b82f6" hideValueLabels labelStride={5} />
        </div>
        <div className="flex flex-col justify-center gap-4 rounded-xl border border-slate-100 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Users2 className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-lg font-bold text-ink-900">
                {newUsersValue}
                <span className="text-xs font-medium text-emerald-600">{newUsersTrend}</span>
              </p>
              <p className="text-xs text-slate-500">New Users This Month</p>
              <p className="text-[11px] text-slate-400">vs last month</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-violet-50 text-violet-600">
              <UserPlus2 className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <p className="text-lg font-bold text-ink-900">{invitedByAdmins}</p>
              <p className="text-xs text-slate-500">Invited by Admins</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
              <UserCheck2 className="h-4.5 w-4.5" />
            </span>
            <div className="min-w-0">
              <p className="text-lg font-bold text-ink-900">{selfRegistrations}</p>
              <p className="text-xs text-slate-500">Self Registrations</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
