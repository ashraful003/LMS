"use client";

import { useState } from "react";
import { Palette } from "lucide-react";
import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";
import { Select } from "@/components/common/Select";
import { Input } from "@/components/common/Input";
import { ColorSelectField } from "@/components/common/ColorSelectField";
import { RadioOption } from "@/components/common/RadioOption";
import { SettingsRow } from "@/components/common/SettingsRow";

type ThemeMode = "Light" | "Dark" | "System";

export function PlatformBrandingDefaultsCard() {
  const [themeMode, setThemeMode] = useState<ThemeMode>("Light");

  return (
    <Card>
      <div className="mb-4 flex items-start gap-3">
        <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-violet-50 text-violet-600">
          <Palette className="h-4.5 w-4.5" />
        </span>
        <div>
          <h3 className="text-base font-semibold text-ink-900">Branding Defaults</h3>
          <p className="text-sm text-slate-500">Set default branding elements for new organizations.</p>
        </div>
      </div>
      <div className="space-y-4">
        <SettingsRow label="Default Logo" helperText="Recommended: 400 x 400px, PNG or SVG">
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 flex-1 items-center rounded-lg border border-slate-200 bg-white px-3">
              <span className="text-base font-bold text-brand-600">
                Proshikhon
                <span className="ml-1.5 block text-[10px] font-medium tracking-wide text-slate-400">Learn &middot; Grow &middot; Perform</span>
              </span>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button variant="secondary" size="sm">
              Change
            </Button>
            <Button variant="danger" size="sm">
              Remove
            </Button>
          </div>
        </SettingsRow>
        <SettingsRow label="Primary Color">
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <ColorSelectField color="#2563EB" hex="#2563EB" />
            </div>
            <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50">
              <Palette className="h-4 w-4" />
            </span>
          </div>
        </SettingsRow>
        <SettingsRow label="Button Style">
          <Select options={["Rounded (Default)", "Pill", "Square"]} />
        </SettingsRow>
        <SettingsRow label="Default Certificate Footer">
          <Input defaultValue="Powered by Proshikhon Learning Platform" />
        </SettingsRow>
        <SettingsRow label="Theme Mode">
          <div className="flex flex-wrap gap-5">
            {(["Light", "Dark", "System"] as ThemeMode[]).map((mode) => (
              <RadioOption
                key={mode}
                name="platform-theme-mode"
                label={mode === "Light" ? "Light (Default)" : mode}
                checked={themeMode === mode}
                onSelect={() => setThemeMode(mode)}
              />
            ))}
          </div>
        </SettingsRow>
      </div>
    </Card>
  );
}
