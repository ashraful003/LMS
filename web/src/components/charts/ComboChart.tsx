interface ComboChartProps {
  labels: string[];
  bars: { id: string; label: string; color: string; values: number[] }[];
  /** Optional overlaid trend line, e.g. a completion rate. Omit for a pure grouped-bar chart. */
  line?: { label: string; color: string; values: number[] };
  barMax: number;
  lineMax?: number;
}

/** Grouped bars (e.g. Enrollments/Completions), optionally with an overlaid trend line. */
export function ComboChart({ labels, bars, line, barMax, lineMax = 100 }: ComboChartProps) {
  const width = 560;
  const height = 220;
  const padding = 28;
  const plotWidth = width - padding * 2;
  const plotHeight = height - padding * 2;

  const groupWidth = plotWidth / labels.length;
  const barWidth = Math.min(14, (groupWidth - 12) / bars.length);

  const yForBar = (v: number) => height - padding - (v / barMax) * plotHeight;
  const yForLine = (v: number) => height - padding - (v / lineMax) * plotHeight;
  const xForGroup = (i: number) => padding + i * groupWidth;
  const xForLine = (i: number) => xForGroup(i) + groupWidth / 2;

  const linePath = line?.values.map((v, i) => `${i === 0 ? "M" : "L"}${xForLine(i)},${yForLine(v)}`).join(" ");
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((f) => f * barMax);
  const currentValue = line?.values[line.values.length - 1];

  return (
    <div className="w-full overflow-x-auto">
      <svg viewBox={`0 0 ${width} ${height + 20}`} className="w-full min-w-[420px]" preserveAspectRatio="xMidYMid meet">
        {gridLines.map((g) => (
          <g key={g}>
            <line x1={padding} y1={yForBar(g)} x2={width - padding} y2={yForBar(g)} stroke="#f1f5f9" strokeWidth={1} />
            <text x={0} y={yForBar(g) + 4} fontSize={11} fill="#94a3b8">
              {g}
            </text>
          </g>
        ))}

        {labels.map((_, i) => {
          const groupStart = xForGroup(i) + (groupWidth - bars.length * barWidth) / 2;
          return (
            <g key={i}>
              {bars.map((bar, bi) => (
                <rect
                  key={bar.id}
                  x={groupStart + bi * barWidth}
                  y={yForBar(bar.values[i])}
                  width={barWidth - 3}
                  height={height - padding - yForBar(bar.values[i])}
                  rx={2}
                  fill={bar.color}
                />
              ))}
            </g>
          );
        })}

        {line && (
          <>
            <path d={linePath} fill="none" stroke={line.color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            {line.values.map((v, i) => (
              <circle key={i} cx={xForLine(i)} cy={yForLine(v)} r={4} fill={line.color} stroke="white" strokeWidth={2} />
            ))}

            {/* Callout for the most recent trend value, matching the reference's corner badge. */}
            <g>
              <rect x={xForLine(labels.length - 1) - 20} y={yForLine(currentValue!) - 28} width={40} height={20} rx={5} fill={line.color} />
              <text x={xForLine(labels.length - 1)} y={yForLine(currentValue!) - 14} fontSize={11} fontWeight={600} fill="white" textAnchor="middle">
                {currentValue}%
              </text>
            </g>
          </>
        )}

        {labels.map((label, i) => (
          <text key={label} x={xForLine(i)} y={height + 14} fontSize={11} fill="#94a3b8" textAnchor="middle">
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}
