import { cn } from "@/lib/utils";
import { BannerIllustration } from "./BannerIllustration";

interface SupportHeroBannerProps {
  breadcrumb: string;
  heading: string;
  description: string;
  bannerLines: string[];
  bannerCaption: string;
  /** "brand" (default) is the white-on-gradient card used by Support Sessions; "light" is a pale slate card with dark text, e.g. Audit Logs. */
  tone?: "brand" | "light";
}

/**
 * Distinct hero used by Support Sessions and Audit Logs: a plain (no gradient) left text
 * block alongside a separate, self-contained rounded banner card —
 * unlike PageHero's single full-width gradient background.
 */
export function SupportHeroBanner({ breadcrumb, heading, description, bannerLines, bannerCaption, tone = "brand" }: SupportHeroBannerProps) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-stretch lg:justify-between">
      <div className="max-w-xl">
        <p className="text-sm font-medium text-slate-500">{breadcrumb}</p>
        <h2 className="mt-1 text-3xl font-bold text-ink-900 sm:text-4xl">{heading}</h2>
        <p className="mt-2 text-sm text-slate-600 sm:text-[15px]">{description}</p>
      </div>
      <div
        className={cn(
          "relative flex-1 overflow-hidden rounded-xl px-6 py-5 shadow-card lg:max-w-lg",
          tone === "brand"
            ? "bg-gradient-to-r from-brand-700 via-brand-600 to-blue-500 text-white"
            : "border border-slate-200 bg-slate-50 text-ink-900",
        )}
      >
        <BannerIllustration className="pointer-events-none absolute inset-y-0 right-0 h-full w-2/3 max-w-sm opacity-90" />
        <div className="relative max-w-[240px]">
          {bannerLines.map((line) => (
            <p key={line} className="text-xl font-bold leading-tight sm:text-2xl">
              {line}
            </p>
          ))}
          <p className={cn("mt-2 text-sm", tone === "brand" ? "text-brand-100" : "text-slate-500")}>{bannerCaption}</p>
        </div>
      </div>
    </div>
  );
}
