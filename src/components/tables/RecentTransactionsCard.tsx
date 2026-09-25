import { Card, CardHeader, ViewAllLink } from "@/components/common/Card";
import { SearchInput } from "@/components/common/SearchInput";
import { Badge } from "@/components/common/Badge";
import { paymentStatusTone, type RecentTransactionRow } from "@/lib/data/platformBilling";

export function RecentTransactionsCard({ rows }: { rows: RecentTransactionRow[] }) {
  return (
    <Card noPadding>
      <div className="flex flex-col gap-4 p-5 pb-4 sm:flex-row sm:items-center sm:justify-between">
        <CardHeader title="Recent Transactions" className="mb-0" />
        <div className="flex flex-1 items-center gap-3 sm:max-w-md">
          <SearchInput placeholder="Search by invoice, organization, or transaction ID..." containerClassName="flex-1" />
          <ViewAllLink label="View All" />
        </div>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[880px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Date</th>
              <th className="py-3 pr-3 font-medium">Transaction ID</th>
              <th className="py-3 pr-3 font-medium">Organization</th>
              <th className="py-3 pr-3 font-medium">Description</th>
              <th className="py-3 pr-3 font-medium">Amount</th>
              <th className="py-3 pr-3 font-medium">Status</th>
              <th className="py-3 font-medium">Payment Method</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3 whitespace-nowrap text-slate-500">{row.date}</td>
                <td className="py-3 pr-3 font-medium text-ink-900">{row.transactionId}</td>
                <td className="py-3 pr-3 text-slate-600">{row.organization}</td>
                <td className="py-3 pr-3 text-slate-600">{row.description}</td>
                <td className="py-3 pr-3 font-medium text-ink-900">${row.amount.toLocaleString()}</td>
                <td className="py-3 pr-3">
                  <Badge label={row.status} tone={paymentStatusTone[row.status]} />
                </td>
                <td className="py-3 whitespace-nowrap text-slate-500">{row.paymentMethod}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
