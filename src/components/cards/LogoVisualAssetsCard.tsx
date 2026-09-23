import type { ReactNode } from "react";
import { Image as ImageIcon, Pencil, CircleCheck, Mountain, Hexagon } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import type { VisualAsset } from "@/lib/data/branding";

const previewById: Record<string, ReactNode> = {
  logo: (
    <div className="flex h-16 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3">
      <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-brand-600 text-white">
        <Mountain className="h-4 w-4" />
      </span>
      <span className="text-left leading-tight">
        <span className="block text-sm font-bold text-ink-900">Acme Corp</span>
        <span className="block text-[10px] text-slate-400">People Learn. Progress Together.</span>
      </span>
    </div>
  ),
  favicon: (
    <div className="flex h-16 w-16 flex-none items-center justify-center rounded-lg border border-slate-200 bg-slate-50">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
        <Hexagon className="h-4.5 w-4.5" />
      </span>
    </div>
  ),
  cover: (
    <div className="flex h-16 w-28 flex-none items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-gradient-to-br from-blue-50 to-brand-100">
      <Mountain className="h-7 w-7 text-brand-400" />
    </div>
  ),
};

export function LogoVisualAssetsCard({ assets }: { assets: VisualAsset[] }) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-semibold text-ink-900">
          <ImageIcon className="h-4 w-4 text-brand-500" />
          Logo &amp; Visual Assets
        </h3>
        <Button variant="secondary" size="sm" icon={<Pencil className="h-3.5 w-3.5" />}>
          Edit
        </Button>
      </div>
      <div className="space-y-5">
        {assets.map((asset) => (
          <div key={asset.id}>
            <p className="mb-1.5 text-xs font-medium text-slate-500">{asset.label}</p>
            <div className="flex flex-wrap items-center gap-3">
              {previewById[asset.id]}
              <div className="min-w-0 flex-1">
                <Button variant="secondary" size="sm">
                  {asset.actionLabel}
                </Button>
                <p className="mt-1.5 text-xs text-slate-500">{asset.helperText}</p>
                {asset.uploaded && (
                  <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                    <CircleCheck className="h-3.5 w-3.5" />
                    Uploaded
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
