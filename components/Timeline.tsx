import type { AcademicEvent } from "@/lib/data";
import { EVENT_COLORS, getEventStatus } from "@/lib/data";

interface TimelineProps {
  events: AcademicEvent[];
}

export default function Timeline({ events }: TimelineProps) {
  const sorted = [...events].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()
  );

  const minDate = new Date(sorted[0].start + "T00:00:00");
  const maxDate = new Date(sorted[sorted.length - 1].end + "T00:00:00");
  const totalMs = maxDate.getTime() - minDate.getTime();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold text-slate-900">타임라인</h2>

      <div className="relative">
        <div className="absolute left-0 right-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-slate-100" />

        <div className="relative flex h-32 items-end justify-between gap-1">
          {sorted.map((event, index) => {
            const startMs = new Date(event.start + "T00:00:00").getTime() - minDate.getTime();
            const endMs = new Date(event.end + "T00:00:00").getTime() - minDate.getTime();
            const left = (startMs / totalMs) * 100;
            const width = Math.max(((endMs - startMs) / totalMs) * 100, 2);
            const status = getEventStatus(event);
            const color = EVENT_COLORS[index % EVENT_COLORS.length]!;

            return (
              <div
                key={event.id}
                className="group absolute bottom-8"
                style={{ left: `${left}%`, width: `${width}%` }}
                title={`${event.title}: ${event.start} ~ ${event.end}`}
              >
                <div
                  className={`h-6 rounded-md ${color.bg} opacity-80 transition-all group-hover:opacity-100 group-hover:h-8 ${
                    status === "active" ? "ring-2 ring-emerald-400 ring-offset-1" : ""
                  }`}
                />
                <p className="mt-2 hidden text-[10px] font-medium text-slate-600 group-hover:block truncate">
                  {event.title}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex justify-between text-xs text-slate-400">
          <span>{minDate.toLocaleDateString("ko-KR", { month: "short", day: "numeric" })}</span>
          <span>{maxDate.toLocaleDateString("ko-KR", { month: "short", day: "numeric" })}</span>
        </div>
      </div>
    </div>
  );
}
