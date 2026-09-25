import { MapPin, Plus, MoreHorizontal } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { locationStatusTone, type OfficeLocation } from "@/lib/data/organization";

export function OfficeLocationsCard({ locations }: { locations: OfficeLocation[] }) {
  return (
    <Card noPadding>
      <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-4">
        <h3 className="flex items-center gap-2 text-base font-semibold text-ink-900">
          <MapPin className="h-4 w-4 text-brand-500" />
          Office &amp; Branch Locations
        </h3>
        <Button size="sm" icon={<Plus className="h-4 w-4" />}>
          Add Location
        </Button>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Location Name</th>
              <th className="py-3 pr-3 font-medium">City</th>
              <th className="py-3 pr-3 font-medium">Address</th>
              <th className="py-3 pr-3 font-medium">Employees</th>
              <th className="py-3 pr-3 font-medium">Status</th>
              <th className="w-10 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {locations.map((loc) => (
              <tr key={loc.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3 font-medium text-ink-900">{loc.name}</td>
                <td className="py-3 pr-3 text-slate-600">{loc.city}</td>
                <td className="py-3 pr-3 text-slate-600">{loc.address}</td>
                <td className="py-3 pr-3 text-slate-600">{loc.employees}</td>
                <td className="py-3 pr-3">
                  <Badge label={loc.status} tone={locationStatusTone[loc.status]} />
                </td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${loc.name}`}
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
