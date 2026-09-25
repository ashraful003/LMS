import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/common/Card";

interface FormSectionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  children: ReactNode;
}

export function FormSectionCard({ icon: Icon, title, description, children }: FormSectionCardProps) {
  return (
    <Card>
      <div className="mb-5 flex items-start gap-3">
        <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Icon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-ink-900">{title}</h3>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
      </div>
      {children}
    </Card>
  );
}
