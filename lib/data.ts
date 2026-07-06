export interface AcademicEvent {
  id: number;
  start: string;
  end: string;
  title: string;
}

export const academicEvents: AcademicEvent[] = [
  { id: 1, start: "2026-06-09", end: "2026-06-15", title: "기말고사" },
  { id: 2, start: "2026-06-16", end: "2026-06-22", title: "보강기간" },
  { id: 3, start: "2026-06-22", end: "2026-07-03", title: "재입학 신청기간" },
  { id: 4, start: "2026-06-23", end: "2026-07-06", title: "하계 계절학기" },
  { id: 5, start: "2026-06-23", end: "2026-08-31", title: "미등록 휴학기간" },
  { id: 6, start: "2026-06-23", end: "2026-06-23", title: "하계방학" },
  { id: 7, start: "2026-06-25", end: "2026-06-30", title: "성적공시 및 정정" },
  { id: 8, start: "2026-07-13", end: "2026-08-31", title: "휴학연기 신청기간" },
  { id: 9, start: "2026-07-13", end: "2026-07-17", title: "복학기간" },
  { id: 10, start: "2026-07-29", end: "2026-07-31", title: "예비수강 신청기간" },
];

export const EVENT_COLORS = [
  { bg: "bg-blue-500", text: "text-blue-500", light: "bg-blue-500/10" },
  { bg: "bg-violet-500", text: "text-violet-500", light: "bg-violet-500/10" },
  { bg: "bg-emerald-500", text: "text-emerald-500", light: "bg-emerald-500/10" },
  { bg: "bg-amber-500", text: "text-amber-500", light: "bg-amber-500/10" },
  { bg: "bg-rose-500", text: "text-rose-500", light: "bg-rose-500/10" },
  { bg: "bg-cyan-500", text: "text-cyan-500", light: "bg-cyan-500/10" },
  { bg: "bg-indigo-500", text: "text-indigo-500", light: "bg-indigo-500/10" },
  { bg: "bg-orange-500", text: "text-orange-500", light: "bg-orange-500/10" },
  { bg: "bg-teal-500", text: "text-teal-500", light: "bg-teal-500/10" },
  { bg: "bg-fuchsia-500", text: "text-fuchsia-500", light: "bg-fuchsia-500/10" },
] as const;

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "short",
  });
}

export function formatDateShort(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("ko-KR", {
    month: "short",
    day: "numeric",
  });
}

export function getDurationDays(start: string, end: string): number {
  const startDate = new Date(start + "T00:00:00");
  const endDate = new Date(end + "T00:00:00");
  return Math.round((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
}

export function isEventActive(event: AcademicEvent, today: Date = new Date()): boolean {
  const start = new Date(event.start + "T00:00:00");
  const end = new Date(event.end + "T23:59:59");
  return today >= start && today <= end;
}

export function isEventUpcoming(event: AcademicEvent, today: Date = new Date()): boolean {
  const start = new Date(event.start + "T00:00:00");
  return today < start;
}

export function getEventStatus(event: AcademicEvent, today: Date = new Date()): "active" | "upcoming" | "past" {
  if (isEventActive(event, today)) return "active";
  if (isEventUpcoming(event, today)) return "upcoming";
  return "past";
}
