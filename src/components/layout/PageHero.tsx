import { ForestIllustration } from "./ForestIllustration";
import type { BannerStat } from "./PageBanner";

interface PageHeroProps {
  breadcrumb: string;
  heading: string;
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
}

/**
 * Full-bleed light hero used by screens like Trainers, distinct from the
 * rounded gradient PageBanner used elsewhere — matches that reference exactly.
 * The negative margins cancel AppShell's content gutter so the background
 * reaches the viewport edge while its own padding keeps content aligned.
 */
export function PageHero({ breadcrumb, heading, description, stats, quote, sideText, sideTextUnderline, sideLines }: PageHeroProps) {
  return (
    <div className="relative -mx-4 overflow-hidden bg-gradient-to-r from-blue-50 via-brand-50 to-blue-50 px-4 py-8 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <ForestIllustration className="pointer-events-none absolute inset-y-0 right-0 h-full w-full max-w-2xl opacity-80" />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-slate-500">{breadcrumb}</p>
          <h2 className="mt-1 text-3xl font-bold text-ink-900 sm:text-4xl">{heading}</h2>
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
          <div className="flex-none text-right leading-tight">
            {sideLines.map((line, i) => (
              <p
                key={line}
                className={
                  i < 3
                    ? "text-lg font-bold text-ink-900 sm:text-xl"
                    : "text-lg font-bold text-brand-600 sm:text-xl"
                }
              >
                {line}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
