import { Pencil, Palette, UserPlus2, Power } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { OrgLogo } from "@/components/common/OrgLogo";
import { Badge } from "@/components/common/Badge";
import type { StatusTone } from "@/lib/types";

interface OrganizationHeaderCardProps {
  code: string;
  name: string;
  tagline: string;
  status: "Active" | "Suspended";
}

const statusTone: Record<"Active" | "Suspended", StatusTone> = {
  Active: "success",
  Suspended: "danger",
};

export function OrganizationHeaderCard({ code, name, tagline, status }: OrganizationHeaderCardProps) {
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <OrgLogo code={code} name={name} size="lg" />
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-bold text-ink-900">{name}</h2>
              <Badge label={status} tone={statusTone[status]} />
            </div>
            <p className="mt-0.5 text-sm text-slate-500">{tagline}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="secondary" size="sm" icon={<Pencil className="h-3.5 w-3.5" />}>
            Edit Organization
          </Button>
          <Button variant="secondary" size="sm" icon={<Palette className="h-3.5 w-3.5" />}>
            Manage Branding
          </Button>
          <Button variant="secondary" size="sm" icon={<UserPlus2 className="h-3.5 w-3.5" />}>
            Allocate Seats
          </Button>
          <Button variant="danger" size="sm" icon={<Power className="h-3.5 w-3.5" />}>
            Suspend / Deactivate
          </Button>
        </div>
      </div>
    </Card>
  );
}
