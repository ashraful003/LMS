import { Download, Plus } from "lucide-react";
import { Card } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { OrganizationTable } from "@/components/tables/OrganizationTable";
import type { Organization } from "@/lib/data/platformOrganizations";

export function OrganizationsDirectoryCard({ organizations, totalCount }: { organizations: Organization[]; totalCount: number }) {
  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-ink-900">Organizations ({totalCount})</h3>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <SearchInput placeholder="Search organizations, admins, or plans..." containerClassName="min-w-[220px] flex-1" />
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500">Plan</label>
            <Select options={["All Plans", "Enterprise", "Business", "Growth"]} className="w-36" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500">Status</label>
            <Select options={["All Statuses", "Active", "Pending", "Suspended"]} className="w-36" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500">Industry</label>
            <Select options={["All Industries", "Technology", "Healthcare", "Manufacturing", "Education"]} className="w-40" />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-500">Sort by</label>
            <Select options={["Recently Added", "Name (A-Z)", "Seat Usage", "Renewal Date"]} className="w-40" />
          </div>
        </div>
      </div>
      <OrganizationTable rows={organizations} />
    </Card>
  );
}
