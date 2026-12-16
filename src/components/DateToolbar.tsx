"use client";

import { HARVEST_DATES, WEEK_STARTS } from "@/data/seed";
import { useDemoStore } from "@/context/DemoStore";
import { formatDayShort, formatMonthDay, weekDatesFor } from "@/lib/dates";

export function DateToolbar() {
  const { selectedDate, setSelectedDate, viewMode, setViewMode } =
    useDemoStore();
  const week = weekDatesFor(selectedDate);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Toggle
          active={viewMode === "day"}
          onClick={() => setViewMode("day")}
          label="Day"
        />
        <Toggle
          active={viewMode === "week"}
          onClick={() => setViewMode("week")}
          label="Week"
        />
      </div>

      {viewMode === "day" ? (
        <div className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {HARVEST_DATES.map((date) => {
            const active = date === selectedDate;
            return (
              <button
                key={date}
                type="button"
                onClick={() => setSelectedDate(date)}
                className={`min-h-12 shrink-0 rounded-xl border-2 px-3 py-2 text-sm font-bold ${
                  active
                    ? "border-stone-900 bg-stone-900 text-white"
                    : "border-stone-400 bg-white text-stone-900"
                }`}
              >
                {formatDayShort(date)}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {WEEK_STARTS.map((start) => {
            const dates = weekDatesFor(start);
            const active = week[0] === dates[0];
            const end = dates[dates.length - 1];
            return (
              <button
                key={start}
                type="button"
                onClick={() => setSelectedDate(start)}
                className={`min-h-12 flex-1 rounded-xl border-2 px-3 py-2 text-sm font-bold sm:flex-none ${
                  active
                    ? "border-stone-900 bg-stone-900 text-white"
                    : "border-stone-400 bg-white text-stone-900"
                }`}
              >
                {formatMonthDay(start)} – {formatMonthDay(end)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Toggle({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-12 min-w-24 flex-1 rounded-xl border-2 text-base font-bold sm:flex-none ${
        active
          ? "border-emerald-800 bg-emerald-700 text-white"
          : "border-stone-400 bg-white text-stone-800"
      }`}
    >
      {label}
    </button>
  );
}
