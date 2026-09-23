import { Layers, Plus, MoreHorizontal } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Badge } from "@/components/common/Badge";
import { themeStatusTone, type ThemePreset } from "@/lib/data/branding";

export function ThemePresetsCard({ themes }: { themes: ThemePreset[] }) {
  return (
    <Card noPadding>
      <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-4">
        <h3 className="flex items-center gap-2 text-base font-semibold text-ink-900">
          <Layers className="h-4 w-4 text-brand-500" />
          Theme Presets / Brand Variants
        </h3>
        <Button size="sm" icon={<Plus className="h-4 w-4" />}>
          Create New Theme
        </Button>
      </div>
      <div className="overflow-x-auto px-5 pb-5 sm:px-6">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-100 text-left text-xs font-medium uppercase tracking-wide text-slate-400">
              <th className="py-3 pr-3 font-medium">Theme Name</th>
              <th className="py-3 pr-3 font-medium">Preview</th>
              <th className="py-3 pr-3 font-medium">Description</th>
              <th className="py-3 pr-3 font-medium">Status</th>
              <th className="w-10 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {themes.map((theme) => (
              <tr key={theme.id} className="hover:bg-slate-50/60">
                <td className="py-3 pr-3 font-medium text-ink-900">{theme.name}</td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-1">
                    {theme.colors.map((color, idx) => (
                      <span key={idx} className="h-4 w-4 flex-none rounded-full border border-white shadow-sm" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </td>
                <td className="py-3 pr-3 text-slate-600">{theme.description}</td>
                <td className="py-3 pr-3">
                  <Badge label={theme.status} tone={themeStatusTone[theme.status]} />
                </td>
                <td className="py-3">
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
                    aria-label={`Actions for ${theme.name}`}
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
