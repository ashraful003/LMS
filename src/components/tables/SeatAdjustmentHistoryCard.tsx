import { ArrowRight } from "lucide-react";
import { Card } from "@/components/common/Card";
import { adjustmentActionTone, type SeatAdjustment } from "@/lib/data/seatManagement";

export function SeatAdjustmentHistoryCard({ items }: { items: SeatAdjustment[] }) {
  return (
    <Card noPadding>
      <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-4">
        <div>
          <h3 className="text-base font-semibold text-ink-900">Seat Adjustment History</h3>
          <p className="text-sm text-slate-500">Recent seat allocation changes, upgrades, and other license activities.</p>
        </div>
        <button type="button" className="flex flex-none items-center gap-1.5 text-sm font-medium text-brand-600 hover:text-brand-700">
          View All History
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Date &amp; Time</th>
              <th className="py-3 pr-3 font-medium">Organization</th>
              <th className="py-3 pr-3 font-medium">Action</th>
              <th className="py-3 pr-3 font-medium">Details</th>
              <th className="py-3 pr-3 font-medium">Changed By</th>
              <th className="py-3 font-medium">Reason</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{item.dateTime}</td>
                <td className="py-3 pr-3 font-medium text-ink-900">{item.organization}</td>
                <td className="py-3 pr-3">
                  <span className="flex items-center gap-1.5 whitespace-nowrap text-slate-600">
                    <span className={`h-1.5 w-1.5 flex-none rounded-full ${adjustmentActionTone[item.action]}`} />
                    {item.action}
                  </span>
                </td>
                <td className="py-3 pr-3 text-slate-600">{item.details}</td>
                <td className="py-3 pr-3 text-slate-600">{item.changedBy}</td>
                <td className="py-3 text-slate-500">{item.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
