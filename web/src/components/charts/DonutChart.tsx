import type { LegendDatum } from "@/lib/types";

interface DonutChartProps {
  data: LegendDatum[];
  centerLabel: string;
  centerValue: string;
  size?: number;
  strokeWidth?: number;
  showLegend?: boolean;
  /** Hides the raw count in the legend, showing only the percentage, e.g. for the Audit Logs event distribution. */
  showValues?: boolean;
}

/** Simple dependency-free SVG donut chart with a centered value and an optional legend list. */
export function DonutChart({
  data,
  centerLabel,
  centerValue,
  size = 176,
  strokeWidth = 22,
  showLegend = true,
  showValues = true,
}: DonutChartProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let offsetAcc = 0;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
      <div className="relative flex-none" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#f1f5f9"
            strokeWidth={strokeWidth}
          />
          {data.map((slice) => {
            const dash = (slice.percent / 100) * circumference;
            const circle = (
              <circle
                key={slice.id}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={slice.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={-offsetAcc}
                strokeLinecap="butt"
              />
            );
            offsetAcc += dash;
            return circle;
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-bold text-ink-900">{centerValue}</span>
          <span className="text-xs text-slate-500">{centerLabel}</span>
        </div>
      </div>

      {showLegend && (
        <div className="w-full min-w-0 flex-1">
          {/* auto-fit responds to the card's actual width, not the viewport, so
              it never crushes long labels the way a `sm:` breakpoint would in a
              narrow sidebar card. */}
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-x-4 gap-y-2 text-sm">
            {data.map((slice) => (
              <li key={slice.id} className="flex items-center justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2 text-slate-600">
                  <span
                    className="h-2.5 w-2.5 flex-none rounded-full"
                    style={{ backgroundColor: slice.color }}
                  />
                  <span className="truncate">{slice.label}</span>
                </span>
                <span className="flex-none font-medium text-ink-900">
                  {showValues && <>{slice.value.toLocaleString()} </>}
                  <span className={showValues ? "ml-1 text-slate-400" : undefined}>{slice.percent}%</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
