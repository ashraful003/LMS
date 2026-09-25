import Link from "next/link";
import { BarChart3, ArrowRight, Plus } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";

export function InsightsPromoCard() {
  return (
    <Card>
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
        <BarChart3 className="h-5 w-5" />
      </span>
      <p className="mt-3 text-sm font-semibold text-ink-900">Dive deeper into platform insights</p>
      <p className="mt-1 text-xs leading-snug text-slate-500">
        View detailed analytics, usage reports, and organization performance.
      </p>
      <Link
        href="/platform-admin/reports"
        className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-brand-600 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-700"
      >
        View Global Reports
        <ArrowRight className="h-4 w-4" />
      </Link>
      <Button variant="secondary" className="mt-2.5 w-full justify-center" icon={<Plus className="h-4 w-4" />}>
        Add Organization
      </Button>
    </Card>
  );
}
