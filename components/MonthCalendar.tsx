import type { AcademicEvent } from "@/lib/data";
import { EVENT_COLORS, getEventStatus } from "@/lib/data";

interface MonthCalendarProps {
  events: AcademicEvent[];
  year: number;
  month: number;
}

export default function MonthCalendar({ events, year, month }: MonthCalendarProps) {
  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0);
  const daysInMonth = lastDay.getDate();
  const startWeekday = firstDay.getDay();

  const monthEvents = events.filter((e) => {
    const eStart = new Date(e.start + "T00:00:00");
    const eEnd = new Date(e.end + "T00:00:00");
    const mStart = new Date(year, month - 1, 1);
    const mEnd = new Date(year, month, 0);
    return eStart <= mEnd && eEnd >= mStart;
  });

  function getEventsForDay(day: number): AcademicEvent[] {
    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return monthEvents.filter((e) => e.start <= dateStr && e.end >= dateStr);
  }

  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() + 1 === month;
  const todayDate = today.getDate();

  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">
        {year}년 {month}월
      </h2>

      <div className="grid grid-cols-7 gap-px rounded-lg overflow-hidden bg-slate-200">
        {weekdays.map((day, i) => (
          <div
            key={day}
            className={`bg-slate-50 py-2 text-center text-xs font-medium ${
              i === 0 ? "text-rose-500" : i === 6 ? "text-brand-500" : "text-slate-500"
            }`}
          >
            {day}
          </div>
        ))}

        {Array.from({ length: startWeekday }).map((_, i) => (
          <div key={`empty-${i}`} className="bg-white min-h-[4.5rem] p-1" />
        ))}

        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const dayEvents = getEventsForDay(day);
          const isToday = isCurrentMonth && day === todayDate;

          return (
            <div
              key={day}
              className={`bg-white min-h-[4.5rem] p-1 ${
                isToday ? "ring-2 ring-inset ring-brand-400" : ""
              }`}
            >
              <span
                className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium ${
                  isToday
                    ? "bg-brand-500 text-white"
                    : startWeekday + i === 0
                      ? "text-rose-500"
                      : startWeekday + i === 6
                        ? "text-brand-500"
                        : "text-slate-700"
                }`}
              >
                {day}
              </span>
              <div className="mt-0.5 space-y-0.5">
                {dayEvents.slice(0, 2).map((event) => {
                  const colorIdx = events.findIndex((e) => e.id === event.id);
                  const color = EVENT_COLORS[colorIdx % EVENT_COLORS.length]!;
                  const status = getEventStatus(event);
                  return (
                    <div
                      key={event.id}
                      className={`truncate rounded px-1 py-0.5 text-[9px] font-medium text-white ${color.bg} ${
                        status === "past" ? "opacity-50" : ""
                      }`}
                      title={event.title}
                    >
                      {event.title}
                    </div>
                  );
                })}
                {dayEvents.length > 2 && (
                  <div className="text-[9px] text-slate-400 pl-1">+{dayEvents.length - 2}</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
