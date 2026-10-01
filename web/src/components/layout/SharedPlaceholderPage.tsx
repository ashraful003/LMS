"use client";

import { SharedShell } from "./SharedShell";
import { EmptyState } from "@/components/common/EmptyState";

export function SharedPlaceholderPage({ title, description }: { title: string; description: string }) {
  return (
    <SharedShell>
      <div>
        <h1 className="text-2xl font-bold text-ink-900 sm:text-[30px]">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      <EmptyState
        title={`${title} coming soon`}
        description="This section isn't part of the reference screens yet — it's wired into navigation and ready to be designed next."
      />
    </SharedShell>
  );
}
