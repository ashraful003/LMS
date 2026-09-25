import { Building2, Pencil, ExternalLink } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";
import type { StatusTone } from "@/lib/types";
import type { OrganizationInfoField } from "@/lib/data/organization";

const dotStyles: Record<StatusTone, string> = {
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500",
  info: "bg-blue-500",
  neutral: "bg-slate-400",
};

interface OrganizationInfoCardProps {
  fields: OrganizationInfoField[];
  title?: string;
}

export function OrganizationInfoCard({ fields, title = "Organization Information" }: OrganizationInfoCardProps) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-semibold text-ink-900">
          <Building2 className="h-4 w-4 text-brand-500" />
          {title}
        </h3>
        <Button variant="secondary" size="sm" icon={<Pencil className="h-3.5 w-3.5" />}>
          Edit
        </Button>
      </div>
      <div className="space-y-4">
        {fields.map((field) => (
          <div key={field.label}>
            <p className="mb-1.5 text-xs font-medium text-slate-500">{field.label}</p>
            {field.dotTone ? (
              <div className="flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-ink-900">
                <span className={cn("h-1.5 w-1.5 flex-none rounded-full", dotStyles[field.dotTone])} />
                {field.value}
              </div>
            ) : field.href ? (
              <a
                href={field.href}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm font-medium text-brand-600 hover:bg-slate-100"
              >
                <span className="min-w-0 flex-1 truncate">{field.value}</span>
                <ExternalLink className="h-3.5 w-3.5 flex-none" />
              </a>
            ) : (
              <div className="flex h-10 items-center rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700">
                {field.value}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
