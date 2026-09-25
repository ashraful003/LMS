import type { LucideIcon } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { EmptyState } from "@/components/common/EmptyState";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon?: LucideIcon;
}

/**
 * Used for sidebar destinations that fall outside the 4 reference screens,
 * so navigation stays functional across the whole nav without 404s.
 */
export function PlaceholderPage({ title, description, icon }: PlaceholderPageProps) {
  return (
    <AppShell screenLabel="Preview">
      <div>
        <h2 className="text-2xl font-bold text-ink-900 sm:text-[28px]">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      <EmptyState
        title={`${title} coming soon`}
        description="This section isn't part of the reference screens yet — it's wired into navigation and ready to be designed next."
        icon={icon}
      />
    </AppShell>
  );
}
