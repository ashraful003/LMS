"use client";

import { useState, type ReactNode } from "react";
import { DarkSidebar } from "./DarkSidebar";
import { MinimalHeader } from "./MinimalHeader";

/**
 * Distinct shell for the "Manage Training Programs" screen (dark sidebar skin),
 * matching that reference screen's own visual system rather than the light
 * Organization Dashboard shell used by Screens 1, 2 and 4.
 */
export function TrainingProgramsShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <DarkSidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <MinimalHeader onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
          <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-5">{children}</div>
        </main>
        <footer className="border-t border-slate-100 px-4 py-4 text-center text-sm text-slate-400 sm:px-6">
          © 2024 Proshikhon. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
