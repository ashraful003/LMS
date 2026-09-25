import { Check, Minus } from "lucide-react";
import { Card, CardHeader } from "@/components/common/Card";
import type { PermissionMatrixRow } from "@/lib/data/roles";

const columns: { key: keyof Omit<PermissionMatrixRow, "module">; label: string }[] = [
  { key: "hrLdManager", label: "HR-L&D Manager" },
  { key: "deptManager", label: "Dept Manager" },
  { key: "trainer", label: "Trainer" },
  { key: "reviewer", label: "Reviewer" },
  { key: "financeApprover", label: "Finance Approver" },
];

function AccessIcon({ allowed }: { allowed: boolean }) {
  return (
    <span
      className={
        allowed
          ? "inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-500"
          : "inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-400"
      }
    >
      {allowed ? <Check className="h-3 w-3" /> : <Minus className="h-3 w-3" />}
    </span>
  );
}

export function PermissionMatrixCard({ rows }: { rows: PermissionMatrixRow[] }) {
  return (
    <Card>
      <CardHeader title="Permission Matrix Preview" className="mb-1" />
      <p className="-mt-3 mb-4 text-sm text-slate-500">Compare key permissions across roles.</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="pb-2 pr-3 font-medium">Module / Permission</th>
              {columns.map((col) => (
                <th key={col.key} className="pb-2 pr-3 text-center font-medium">
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row) => (
              <tr key={row.module}>
                <td className="py-2.5 pr-3 font-medium text-ink-900">{row.module}</td>
                {columns.map((col) => (
                  <td key={col.key} className="py-2.5 pr-3 text-center">
                    <AccessIcon allowed={row[col.key] === "yes"} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center gap-5 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <AccessIcon allowed />
          Allowed
        </span>
        <span className="flex items-center gap-1.5">
          <AccessIcon allowed={false} />
          Not Allowed
        </span>
      </div>
    </Card>
  );
}
