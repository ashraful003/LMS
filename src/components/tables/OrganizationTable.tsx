"use client";

import { useState } from "react";
import Link from "next/link";
import { MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { OrgLogo } from "@/components/common/OrgLogo";
import { PlanBadge } from "@/components/common/PlanBadge";
import { ProgressBar } from "@/components/common/ProgressBar";
import { orgStatusTone, type Organization } from "@/lib/data/platformOrganizations";

export function OrganizationTable({ rows }: { rows: Organization[] }) {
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
      <table className="w-full min-w-[980px] border-collapse text-sm">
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
            <th className="py-3 pr-3 font-medium">Organization Name</th>
            <th className="py-3 pr-3 font-medium">Admin</th>
            <th className="py-3 pr-3 font-medium">Plan</th>
            <th className="py-3 pr-3 font-medium">Active Learners</th>
            <th className="py-3 pr-3 font-medium">Seat Usage</th>
            <th className="py-3 pr-3 font-medium">Status</th>
            <th className="py-3 pr-3 font-medium">Renewal Date</th>
            <th className="w-10 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.map((org) => (
            <tr key={org.id} className="hover:bg-slate-50/60">
              <td className="py-3">
                <input
                  type="checkbox"
                  checked={selected.has(org.id)}
                  onChange={() => toggleOne(org.id)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                />
              </td>
              <td className="py-3 pr-3">
                <Link href={`/platform-admin/organizations/${org.id}`} className="flex items-center gap-2.5 hover:underline">
                  <OrgLogo code={org.code} name={org.name} size="sm" />
                  <span className="font-medium text-ink-900">{org.name}</span>
                </Link>
              </td>
              <td className="py-3 pr-3 text-slate-600">{org.admin}</td>
              <td className="py-3 pr-3">
                <PlanBadge plan={org.plan} />
              </td>
              <td className="py-3 pr-3 text-slate-600">{org.activeLearners}</td>
              <td className="py-3 pr-3">
                <p className="mb-1 text-xs text-slate-500">
                  {org.seatsUsed.toLocaleString()} / {org.seatsTotal.toLocaleString()}
                </p>
                <div className="flex items-center gap-2">
                  <ProgressBar value={org.seatPercent} tone="info" className="w-20" />
                  <span className="flex-none text-xs font-medium text-ink-900">{org.seatPercent}%</span>
                </div>
              </td>
              <td className="py-3 pr-3">
                <Badge label={org.status} tone={orgStatusTone[org.status]} />
              </td>
              <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{org.renewalDate}</td>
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
          ))}
        </tbody>
      </table>
    </div>
  );
}
