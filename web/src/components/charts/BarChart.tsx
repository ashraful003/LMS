/** Rounds up to a "nice" axis ceiling (e.g. 1820 -> 2000, 92 -> 100) so gridlines read cleanly. */
function niceCeiling(value: number): number {
  if (value <= 0) return 10;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const niceNormalized = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return niceNormalized * magnitude;
}

interface BarChartProps {
  data: { label: string; value: number }[];
  max?: number;
  color?: string;
  formatValue?: (value: number) => string;
  /** Compact sparkline mode: no gridlines or value labels, e.g. a snapshot card. */
  compact?: boolean;
  /** Hides the value label above each bar, e.g. for a dense daily chart with many bars. */
  hideValueLabels?: boolean;
  /** Only renders an x-axis label every Nth bar, e.g. for a 30-bar daily chart. */
  labelStride?: number;
}

/** Vertical bar chart with gridlines and value labels, e.g. training hours by month. */
export function BarChart({
  data,
  max,
  color = "#3b82f6",
  formatValue = (v) => `${v}`,
  compact = false,
  hideValueLabels = false,
  labelStride = 1,
}: BarChartProps) {
  const width = 480;
  const height = compact ? 90 : 200;
  const padding = compact ? 12 : 32;
  const plotWidth = width - padding * 2;
  const plotHeight = height - padding;
  const resolvedMax = max ?? niceCeiling(Math.max(...data.map((d) => d.value)));

  const barSlot = plotWidth / data.length;
  const barWidth = Math.min(compact ? 20 : 36, barSlot * (compact ? 0.6 : 0.5));

  const yFor = (v: number) => height - padding - (v / resolvedMax) * plotHeight;
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(f * resolvedMax));

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height + 20}`} className="w-full min-w-[360px]" preserveAspectRatio="xMidYMid meet">
        {!compact &&
          gridLines.map((g) => (
            <g key={g}>
              <line x1={padding} y1={yFor(g)} x2={width - padding} y2={yFor(g)} stroke="#f1f5f9" strokeWidth={1} />
              <text x={0} y={yFor(g) + 4} fontSize={11} fill="#94a3b8">
                {formatValue(g)}
              </text>
            </g>
          ))}
        {data.map((d, i) => {
          const x = padding + i * barSlot + (barSlot - barWidth) / 2;
          const y = yFor(d.value);
          return (
            <g key={`${d.label}-${i}`}>
              {!compact && !hideValueLabels && (
                <text x={x + barWidth / 2} y={y - 8} fontSize={11} fontWeight={600} fill="#0f1b3d" textAnchor="middle">
                  {formatValue(d.value)}
                </text>
              )}
              <rect x={x} y={y} width={barWidth} height={height - padding - y} rx={3} fill={color} />
              {i % labelStride === 0 && (
                <text x={x + barWidth / 2} y={height + 14} fontSize={10} fill="#94a3b8" textAnchor="middle">
                  {d.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
