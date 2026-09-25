import { Users2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { eventTypeColor, type CalendarEvent } from "@/lib/data/calendar";

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface CalendarMonthGridProps {
  /** 0-indexed month (Date convention), e.g. 0 = January. */
  year: number;
  month: number;
  events: CalendarEvent[];
}

interface DayCell {
  date: Date;
  inMonth: boolean;
}

function buildWeeks(year: number, month: number): DayCell[][] {
  const firstOfMonth = new Date(year, month, 1);
  const startOffset = firstOfMonth.getDay(); // 0 = Sunday
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const rowCount = Math.ceil((startOffset + daysInMonth) / 7);

  const weeks: DayCell[][] = [];
  const cursor = new Date(year, month, 1 - startOffset);
  for (let w = 0; w < rowCount; w++) {
    const week: DayCell[] = [];
    for (let d = 0; d < 7; d++) {
      week.push({ date: new Date(cursor), inMonth: cursor.getMonth() === month });
      cursor.setDate(cursor.getDate() + 1);
    }
    weeks.push(week);
  }
  return weeks;
}

export function CalendarMonthGrid({ year, month, events }: CalendarMonthGridProps) {
  const weeks = buildWeeks(year, month);
  const eventsByDay = new Map<number, CalendarEvent>();
  events.forEach((e) => eventsByDay.set(e.day, e));

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[720px]">
        <div className="grid grid-cols-7 border-b border-slate-100 text-xs font-medium uppercase tracking-wide text-slate-400">
          {WEEKDAY_LABELS.map((label) => (
            <div key={label} className="px-2 py-2">
              {label}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {weeks.flat().map((cell, idx) => {
            const event = cell.inMonth ? eventsByDay.get(cell.date.getDate()) : undefined;
            const tone = event ? eventTypeColor[event.type] : null;
            return (
              <div
                key={idx}
                className={cn(
                  "min-h-[86px] border-b border-r border-slate-100 p-1.5 text-left align-top",
                  !cell.inMonth && "bg-slate-50/60",
                )}
              >
                <span className={cn("text-xs", cell.inMonth ? "text-slate-500" : "text-slate-300")}>
                  {cell.date.getDate()}
                </span>
                {event && tone && (
                  <div className={cn("mt-1 rounded-md px-1.5 py-1", tone.bg)}>
                    <p className={cn("flex items-center gap-1 truncate text-[11px] font-semibold", tone.text)}>
                      <span className={cn("h-1.5 w-1.5 flex-none rounded-full", tone.dot)} />
                      <span className="truncate">{event.title}</span>
                    </p>
                    <p className="flex items-center justify-between text-[10px] text-slate-500">
                      <span>{event.time}</span>
                      {event.hasAssignee && <Users2 className="h-3 w-3 flex-none text-slate-400" />}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
