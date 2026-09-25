import type { LucideIcon } from "lucide-react";
import { BannerIllustration } from "./BannerIllustration";

export interface BannerStat {
  icon: LucideIcon;
  label: string;
}

interface PageBannerProps {
  heading: string;
  emoji?: string;
  /** Optional pill shown inline next to the heading, e.g. a screen/breadcrumb tag. */
  badge?: string;
  description: string;
  stats: BannerStat[];
  sideText: string;
}

export function PageBanner({ heading, emoji, badge, description, stats, sideText }: PageBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-brand-700 via-brand-600 to-blue-500 px-5 py-6 text-white shadow-card sm:px-8 sm:py-7">
      <BannerIllustration className="pointer-events-none absolute inset-y-0 right-0 h-full w-2/3 max-w-lg opacity-90" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="flex flex-wrap items-center gap-2.5 text-2xl font-bold sm:text-[28px]">
            {heading} {emoji}
            {badge && (
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white sm:text-sm">
                {badge}
              </span>
            )}
          </h2>
          <p className="mt-1.5 text-sm text-brand-100 sm:text-[15px]">{description}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-50">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <span key={stat.label} className="flex items-center gap-1.5">
                  <Icon className="h-4 w-4 text-brand-200" />
                  {stat.label}
                </span>
              );
            })}
          </div>
        </div>

        <div className="relative max-w-[220px] text-right text-sm leading-snug text-brand-50 lg:pr-4">
          <p>{sideText}</p>
          <span className="mt-2 inline-block h-0.5 w-10 rounded-full bg-brand-200" />
        </div>
      </div>
    </div>
  );
}
