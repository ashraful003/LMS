import { MoreHorizontal } from "lucide-react";
import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { Badge } from "@/components/common/Badge";
import { ticketStatusTone, type SupportTicket } from "@/lib/data/organizationDetail";

export function RecentSupportTicketsCard({ tickets }: { tickets: SupportTicket[] }) {
  return (
    <Card noPadding>
      <div className="p-5 pb-0">
        <CardHeader title="Recent Support Tickets / Requests" action={<ViewAllLink />} />
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">ID</th>
              <th className="py-3 pr-3 font-medium">Subject</th>
              <th className="py-3 pr-3 font-medium">Category</th>
              <th className="py-3 pr-3 font-medium">Status</th>
              <th className="py-3 pr-3 font-medium">Created</th>
              <th className="w-10 py-3 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {tickets.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3 font-medium text-ink-900">{ticket.id}</td>
                <td className="py-3 pr-3 text-slate-600">{ticket.subject}</td>
                <td className="py-3 pr-3 text-slate-600">{ticket.category}</td>
                <td className="py-3 pr-3">
                  <Badge label={ticket.status} tone={ticketStatusTone[ticket.status]} />
                </td>
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{ticket.created}</td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${ticket.id}`}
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
