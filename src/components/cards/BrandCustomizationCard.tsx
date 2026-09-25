"use client";

import { useState } from "react";
import { Info, Mountain, Hexagon } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Select } from "@/components/common/Select";
import { ColorSelectField } from "@/components/common/ColorSelectField";
import { RadioOption } from "@/components/common/RadioOption";
import { cn } from "@/lib/utils";
import { fontFamilyOptions, buttonStyleOptions, sidebarStyleOptions, themeModeOptions, previewModes, type ThemeMode } from "@/lib/data/tenantBranding";

function FieldLabel({ children }: { children: string }) {
  return (
    <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-700">
      {children}
      <Info className="h-3.5 w-3.5 text-slate-300" />
    </span>
  );
}

export function BrandCustomizationCard() {
  const [themeMode, setThemeMode] = useState<ThemeMode>("Light Mode");
  const [previewMode, setPreviewMode] = useState(previewModes[0]);

  return (
    <Card>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-ink-900">Brand Customization</h3>
          <p className="text-sm text-slate-500">Configure the visual identity and branding elements for your organization.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-slate-500">Preview Mode:</span>
          <div className="flex rounded-lg bg-slate-100 p-1">
            {previewModes.map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setPreviewMode(mode)}
                className={cn(
                  "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  previewMode === mode ? "bg-brand-600 text-white" : "text-slate-500 hover:text-ink-900",
                )}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <FieldLabel>Organization Logo</FieldLabel>
          <div className="flex h-16 items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 px-3">
            <Mountain className="h-5 w-5 text-brand-600" />
            <span className="font-signature text-lg font-bold text-ink-900">acme</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button variant="secondary" size="sm">
              Change Logo
            </Button>
            <Button variant="danger" size="sm">
              Remove
            </Button>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">Recommended: 300 x 100px (PNG, SVG)</p>
        </div>
        <div>
          <FieldLabel>Favicon</FieldLabel>
          <div className="flex h-16 w-16 items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-slate-50">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
              <Hexagon className="h-4 w-4" />
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button variant="secondary" size="sm">
              Change Favicon
            </Button>
            <Button variant="danger" size="sm">
              Remove
            </Button>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">Recommended: 32 x 32px (ICO, PNG)</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <FieldLabel>Primary Color</FieldLabel>
          <ColorSelectField color="#2563EB" hex="#2563EB" />
        </div>
        <div>
          <FieldLabel>Secondary Color</FieldLabel>
          <ColorSelectField color="#7C3AED" hex="#7C3AED" />
        </div>
        <div>
          <FieldLabel>Accent Color</FieldLabel>
          <ColorSelectField color="#10B981" hex="#10B981" />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <FieldLabel>Typography / Font</FieldLabel>
          <Select options={fontFamilyOptions} />
        </div>
        <div>
          <FieldLabel>Button Style</FieldLabel>
          <Select options={buttonStyleOptions} />
        </div>
        <div>
          <FieldLabel>Sidebar Style</FieldLabel>
          <Select options={sidebarStyleOptions} />
        </div>
      </div>

      <div className="mt-5">
        <p className="mb-2 text-sm font-medium text-slate-700">Theme Options</p>
        <div className="flex flex-wrap gap-6">
          {themeModeOptions.map((mode) => (
            <RadioOption key={mode} name="theme-mode" label={mode} checked={themeMode === mode} onSelect={() => setThemeMode(mode)} />
          ))}
        </div>
      </div>
    </Card>
  );
}
