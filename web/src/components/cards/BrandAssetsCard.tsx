import { Image as ImageIcon, Pencil, ExternalLink, Mountain } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";

interface BrandAssetsCardProps {
  companyName: string;
  primaryColor: string;
}

export function BrandAssetsCard({ companyName, primaryColor }: BrandAssetsCardProps) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 text-base font-semibold text-ink-900">
          <ImageIcon className="h-4 w-4 text-brand-500" />
          Brand Assets
        </h3>
        <Button variant="secondary" size="sm" icon={<Pencil className="h-3.5 w-3.5" />}>
          Edit
        </Button>
      </div>
      <div className="space-y-5">
        <div>
          <p className="mb-1.5 text-xs font-medium text-slate-500">Company Logo</p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-16 w-16 flex-none items-center justify-center rounded-xl border border-slate-200 bg-slate-50">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white text-xs font-bold">
                {companyName.slice(0, 2).toUpperCase()}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-ink-900">{companyName}</p>
              <Button variant="secondary" size="sm" className="mt-1.5">
                Upload Logo
              </Button>
            </div>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">PNG, JPG (max 2MB)</p>
        </div>

        <div>
          <p className="mb-1.5 text-xs font-medium text-slate-500">Cover Image</p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-16 w-28 flex-none items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-blue-50 to-brand-100">
              <Mountain className="h-7 w-7 text-brand-400" />
            </div>
            <Button variant="secondary" size="sm">
              Update Cover
            </Button>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">Recommended size: 1600&times;400px</p>
        </div>

        <div>
          <p className="mb-1.5 text-xs font-medium text-slate-500">Primary Brand Color</p>
          <div className="flex items-center gap-2">
            <span className="h-10 w-10 flex-none rounded-lg border border-slate-200" style={{ backgroundColor: primaryColor }} />
            <div className="flex h-10 flex-1 items-center justify-between gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700">
              <span className="uppercase">{primaryColor}</span>
              <ExternalLink className="h-3.5 w-3.5 flex-none text-slate-400" />
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
