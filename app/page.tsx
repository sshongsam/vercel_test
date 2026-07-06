import EventCard from "@/components/EventCard";
import MonthCalendar from "@/components/MonthCalendar";
import Timeline from "@/components/Timeline";
import {
  academicEvents,
  getEventStatus,
  isEventActive,
} from "@/lib/data";

export default function Home() {
  const today = new Date();
  const activeEvents = academicEvents.filter((e) => isEventActive(e, today));
  const upcomingEvents = academicEvents.filter(
    (e) => getEventStatus(e, today) === "upcoming"
  );
  const sortedEvents = [...academicEvents].sort(
    (a, b) => new Date(a.start).getTime() - new Date(b.start).getTime()
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-brand-50/30 to-slate-100">
      {/* Header */}
      <header className="border-b border-white/60 bg-white/70 backdrop-blur-md sticky top-0 z-10">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-200">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M4.5 9.75h15M4.5 19.5h15a1.5 1.5 0 001.5-1.5V7.5a1.5 1.5 0 00-1.5-1.5h-15a1.5 1.5 0 00-1.5 1.5v10.5a1.5 1.5 0 001.5 1.5z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">2026 학사일정</h1>
                <p className="text-xs text-slate-500">Academic Calendar</p>
              </div>
            </div>
            <time className="text-sm text-slate-500 hidden sm:block">
              {today.toLocaleDateString("ko-KR", {
                year: "numeric",
                month: "long",
                day: "numeric",
                weekday: "long",
              })}
            </time>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {/* Hero / Stats */}
        <section className="mb-10">
          <div className="rounded-3xl bg-gradient-to-r from-brand-600 to-brand-800 p-8 text-white shadow-xl shadow-brand-200/50">
            <h2 className="text-2xl sm:text-3xl font-bold text-balance">
              2026년 하계 학사일정
            </h2>
            <p className="mt-2 text-brand-100 text-sm sm:text-base">
              기말고사부터 수강신청까지, 주요 학사 일정을 확인하세요.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4">
              <StatCard
                label="전체 일정"
                value={academicEvents.length}
                unit="건"
              />
              <StatCard
                label="진행 중"
                value={activeEvents.length}
                unit="건"
                highlight
              />
              <StatCard
                label="예정"
                value={upcomingEvents.length}
                unit="건"
              />
            </div>
          </div>
        </section>

        {/* Active events banner */}
        {activeEvents.length > 0 && (
          <section className="mb-8">
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-sm font-medium text-emerald-800 mb-2">
                현재 진행 중인 일정
              </p>
              <div className="flex flex-wrap gap-2">
                {activeEvents.map((event) => (
                  <span
                    key={event.id}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700"
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    {event.title}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Event list */}
          <section className="lg:col-span-3">
            <h2 className="mb-4 text-lg font-semibold text-slate-900">일정 목록</h2>
            <div className="space-y-4">
              {sortedEvents.map((event, index) => (
                <EventCard key={event.id} event={event} index={index} />
              ))}
            </div>
          </section>

          {/* Sidebar */}
          <aside className="lg:col-span-2 space-y-6">
            <Timeline events={academicEvents} />
            <MonthCalendar events={academicEvents} year={2026} month={6} />
            <MonthCalendar events={academicEvents} year={2026} month={7} />
          </aside>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white/50 mt-12">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 text-center text-sm text-slate-400">
          <p>2026 학사일정 · 데이터 출처: Academic Calendar</p>
        </div>
      </footer>
    </div>
  );
}

function StatCard({
  label,
  value,
  unit,
  highlight,
}: {
  label: string;
  value: number;
  unit: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl p-4 text-center ${
        highlight ? "bg-white/20 ring-1 ring-white/30" : "bg-white/10"
      }`}
    >
      <p className="text-xs text-brand-200">{label}</p>
      <p className="mt-1 text-2xl font-bold">
        {value}
        <span className="text-sm font-normal ml-0.5">{unit}</span>
      </p>
    </div>
  );
}
