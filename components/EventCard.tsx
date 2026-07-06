import type { AcademicEvent } from "@/lib/data";
import {
  EVENT_COLORS,
  formatDate,
  formatDateShort,
  getDurationDays,
  getEventStatus,
} from "@/lib/data";

interface EventCardProps {
  event: AcademicEvent;
  index: number;
}

const statusStyles = {
  active: {
    badge: "bg-emerald-100 text-emerald-700 ring-emerald-200",
    label: "진행 중",
    dot: "bg-emerald-500 animate-pulse",
  },
  upcoming: {
    badge: "bg-brand-100 text-brand-700 ring-brand-200",
    label: "예정",
    dot: "bg-brand-500",
  },
  past: {
    badge: "bg-slate-100 text-slate-500 ring-slate-200",
    label: "종료",
    dot: "bg-slate-300",
  },
};

export default function EventCard({ event, index }: EventCardProps) {
  const status = getEventStatus(event);
  const style = statusStyles[status];
  const duration = getDurationDays(event.start, event.end);
  const color = EVENT_COLORS[index % EVENT_COLORS.length]!;
  const isSingleDay = event.start === event.end;

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${
        status === "active"
          ? "border-emerald-200 ring-2 ring-emerald-100"
          : "border-slate-200"
      }`}
    >
      <div className={`absolute left-0 top-0 h-full w-1.5 ${color.bg}`} />

      <div className="flex items-start justify-between gap-4 pl-3">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${style.badge}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
              {style.label}
            </span>
            <span className="text-xs text-slate-400">
              {isSingleDay ? "1일" : `${duration}일`}
            </span>
          </div>

          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-brand-700 transition-colors">
            {event.title}
          </h3>

          <div className="mt-3 flex flex-col gap-1 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <CalendarIcon className="text-slate-400" />
              {isSingleDay ? (
                <span>{formatDate(event.start)}</span>
              ) : (
                <span>
                  {formatDateShort(event.start)} ~ {formatDate(event.end)}
                </span>
              )}
            </div>
          </div>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${color.light}`}
        >
          <span className={`text-lg font-bold ${color.text}`}>
            {index + 1}
          </span>
        </div>
      </div>
    </article>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={`h-4 w-4 ${className ?? ""}`}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6.75 3v2.25M17.25 3v2.25M4.5 9.75h15M4.5 19.5h15a1.5 1.5 0 001.5-1.5V7.5a1.5 1.5 0 00-1.5-1.5h-15a1.5 1.5 0 00-1.5 1.5v10.5a1.5 1.5 0 001.5 1.5z"
      />
    </svg>
  );
}
