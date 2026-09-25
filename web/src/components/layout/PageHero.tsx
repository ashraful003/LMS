import type { ReactNode } from "react";
import { ForestIllustration } from "./ForestIllustration";
import type { BannerStat } from "./PageBanner";

interface PageHeroProps {
  /** Small text above the heading, e.g. "Organization Admin / HR-L&D — Screen 3". Omit when using `badge` instead. */
  breadcrumb?: string;
  heading: string;
  /** Optional emoji rendered inline after the heading text. */
  emoji?: string;
  /** Optional pill rendered inline next to the heading (alternative to `breadcrumb` above it), e.g. "Platform Admin — Screen 1". */
  badge?: string;
  /** Renders `badge` as its own pill line above the heading instead of inline next to it. */
  badgeAbove?: boolean;
  description: string;
  /** Optional org-context row (icon + label items) beneath the description, matching PageBanner's stats row. */
  stats?: BannerStat[];
  /** Italic quoted callout (e.g. Trainers, Sessions). Mutually exclusive with `sideText`. */
  quote?: string;
  /** Plain, non-italic callout without quotation marks (e.g. Assessments). */
  sideText?: string;
  /** Adds the small decorative underline beneath `sideText` (e.g. Settings). */
  sideTextUnderline?: boolean;
  /** Stacked bold lines (e.g. Feedback: "Listen" / "Learn" / "Improve"). Mutually exclusive with `quote`/`sideText`. */
  sideLines?: string[];
  /** Index from which `sideLines` switch from dark to the brand-accent color. Defaults to 3 (matches existing 5-line callouts). */
  sideLinesAccentFrom?: number;
  /** Optional small caption rendered below `sideLines`/`sideText`, e.g. "Transforming organizations through continuous learning." */
  sideDescription?: string;
  /** Optional action buttons rendered between the text block and the side callout, e.g. Export/Add Organization. */
  actions?: ReactNode;
}

/**
 * Full-bleed light hero used by screens like Trainers, distinct from the
 * rounded gradient PageBanner used elsewhere — matches that reference exactly.
 * The negative margins cancel AppShell's content gutter so the background
 * reaches the viewport edge while its own padding keeps content aligned.
 */
export function PageHero({
  breadcrumb,
  heading,
  emoji,
  badge,
  badgeAbove,
  description,
  stats,
  quote,
  sideText,
  sideTextUnderline,
  sideLines,
  sideLinesAccentFrom = 3,
  sideDescription,
  actions,
}: PageHeroProps) {
  return (
    <div className="relative -mx-4 overflow-hidden bg-gradient-to-r from-blue-50 via-brand-50 to-blue-50 px-4 py-8 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <ForestIllustration className="pointer-events-none absolute inset-y-0 right-0 h-full w-full max-w-2xl opacity-80" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          {breadcrumb && <p className="text-sm font-medium text-slate-500">{breadcrumb}</p>}
          {badge && badgeAbove && (
            <span className="mb-1.5 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 sm:text-sm">
              {badge}
            </span>
          )}
          <h2 className="mt-1 flex flex-wrap items-center gap-2.5 text-3xl font-bold text-ink-900 sm:text-4xl">
            {heading} {emoji}
            {badge && !badgeAbove && (
              <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 sm:text-sm">
                {badge}
              </span>
            )}
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-[15px]">{description}</p>
          {stats && (
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <span key={stat.label} className="flex items-center gap-1.5">
                    <Icon className="h-4 w-4 text-brand-500" />
                    {stat.label}
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {actions && <div className="flex flex-none flex-wrap items-start gap-2.5">{actions}</div>}

        {quote && (
          <blockquote className="max-w-[220px] flex-none text-right text-base font-medium italic leading-snug text-brand-700">
            &ldquo;{quote}&rdquo;
          </blockquote>
        )}
        {sideText && (
          <div className="max-w-[220px] flex-none text-right">
            <p className="text-sm leading-snug text-slate-600">{sideText}</p>
            {sideTextUnderline && (
              <span className="mt-2 inline-block h-0.5 w-10 rounded-full bg-brand-300" />
            )}
          </div>
        )}
        {sideLines && (
          <div className="max-w-[240px] flex-none text-right leading-tight">
            {sideLines.map((line, i) => (
              <p
                key={line}
                className={
                  i < sideLinesAccentFrom
                    ? "text-lg font-bold text-ink-900 sm:text-xl"
                    : "text-lg font-bold text-brand-600 sm:text-xl"
                }
              >
                {line}
              </p>
            ))}
            {sideDescription && (
              <>
                <span className="mt-2 inline-block h-0.5 w-10 rounded-full bg-brand-300" />
                <p className="mt-2 text-sm leading-snug text-slate-500">{sideDescription}</p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
