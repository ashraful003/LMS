import { Mail, Phone, Pencil } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Avatar } from "@/components/common/Avatar";
import type { PrimaryAdmin } from "@/lib/data/organizationDetail";

function DetailRow({ label, value, dot }: { label: string; value: string; dot?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="flex items-center gap-1.5 font-medium text-ink-900">
        {dot && <span className="h-1.5 w-1.5 flex-none rounded-full bg-emerald-500" />}
        {value}
      </span>
    </div>
  );
}

export function PrimaryAdminCard({ admin }: { admin: PrimaryAdmin }) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">Primary Admin / Contact</h3>
        <Button variant="secondary" size="sm" icon={<Pencil className="h-3.5 w-3.5" />}>
          Edit
        </Button>
      </div>
      <div className="flex items-center gap-3">
        <Avatar name={admin.name} size="lg" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink-900">{admin.name}</p>
          <p className="truncate text-xs text-slate-500">{admin.title}</p>
        </div>
      </div>
      <div className="mt-3 space-y-1.5 text-sm text-slate-600">
        <p className="flex items-center gap-1.5">
          <Mail className="h-3.5 w-3.5 flex-none text-slate-400" />
          {admin.email}
        </p>
        <p className="flex items-center gap-1.5">
          <Phone className="h-3.5 w-3.5 flex-none text-slate-400" />
          {admin.phone}
        </p>
      </div>
      <div className="my-4 border-t border-slate-100" />
      <div className="space-y-2.5">
        <DetailRow label="Work Email" value={admin.workEmail} />
        <DetailRow label="Department" value={admin.department} />
        <DetailRow label="Role" value={admin.role} />
        <DetailRow label="Last Active" value={admin.lastActive} dot />
      </div>
    </Card>
  );
}
