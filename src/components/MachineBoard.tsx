"use client";

import { MACHINES } from "@/data/seed";
import { DateToolbar } from "@/components/DateToolbar";
import { useDemoStore } from "@/context/DemoStore";
import { formatDayLabel, formatDayShort, weekDatesFor } from "@/lib/dates";
import {
  assignmentForMachine,
  coverageForDay,
  coverageForWeek,
  getPerson,
  isConflictSlot,
} from "@/lib/schedule";

export function MachineBoard() {
  const { state, selectedDate, viewMode, openAssign } = useDemoStore();
  const week = weekDatesFor(selectedDate);
  const coverage =
    viewMode === "day"
      ? coverageForDay(state, selectedDate)
      : coverageForWeek(state, week);

  const coverageLabel =
    viewMode === "day"
      ? `${coverage.covered} of ${coverage.total} machines covered ${formatDayLabel(selectedDate)}`
      : `${coverage.covered} of ${coverage.total} machines covered this week`;

  return (
    <div className="space-y-4">
      <DateToolbar />

      <p className="rounded-xl border-2 border-stone-800 bg-white px-4 py-3 text-lg font-extrabold text-stone-950">
        {coverageLabel}
      </p>

      {/* Phone: stacked day cards */}
      <div className={viewMode === "week" ? "md:hidden" : ""}>
        {(viewMode === "day" ? [selectedDate] : week).map((date) => (
          <div key={date} className="mb-4 space-y-2">
            {viewMode === "week" && (
              <h2 className="sticky top-0 z-10 bg-[var(--app-bg)] py-2 text-base font-extrabold text-stone-900">
                {formatDayShort(date)}
              </h2>
            )}
            {MACHINES.map((machine) => {
              const assignment = assignmentForMachine(state, date, machine.id);
              const person = assignment
                ? getPerson(state, assignment.personId)
                : undefined;
              const conflict = isConflictSlot(state, date, machine.id);
              const empty = !assignment || conflict;
              const actionLabel = empty ? "Assign" : "Change";

              return (
                <button
                  key={`${date}-${machine.id}`}
                  type="button"
                  onClick={() => openAssign(date, machine.id)}
                  className={`flex min-h-16 w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left ${
                    empty
                      ? "border-red-800 bg-red-100"
                      : "border-stone-700 bg-white"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-base font-extrabold text-stone-950">
                      {machine.name}
                    </div>
                    <div
                      className={`text-sm font-semibold ${
                        empty ? "text-red-900" : "text-stone-700"
                      }`}
                    >
                      {conflict
                        ? `${person?.name ?? "?"}, day off (needs operator)`
                        : person
                          ? person.name
                          : "Needs operator"}
                    </div>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-stone-600">
                    {actionLabel}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* iPad+: week grid */}
      {viewMode === "week" && (
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 bg-[var(--app-bg)] p-2 text-sm font-extrabold text-stone-900">
                  Machine
                </th>
                {week.map((date) => (
                  <th
                    key={date}
                    className="p-2 text-center text-sm font-extrabold text-stone-900"
                  >
                    {formatDayShort(date)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MACHINES.map((machine) => (
                <tr key={machine.id}>
                  <th className="sticky left-0 z-10 max-w-[10rem] bg-[var(--app-bg)] p-2 text-sm font-bold text-stone-900">
                    {machine.name}
                  </th>
                  {week.map((date) => {
                    const assignment = assignmentForMachine(
                      state,
                      date,
                      machine.id,
                    );
                    const person = assignment
                      ? getPerson(state, assignment.personId)
                      : undefined;
                    const conflict = isConflictSlot(state, date, machine.id);
                    const empty = !assignment || conflict;

                    return (
                      <td key={date} className="p-1.5">
                        <button
                          type="button"
                          onClick={() => openAssign(date, machine.id)}
                          className={`flex min-h-14 w-full items-center justify-center rounded-xl border-2 px-2 py-2 text-center text-sm font-bold ${
                            empty
                              ? "border-red-800 bg-red-100 text-red-950"
                              : "border-stone-600 bg-white text-stone-950"
                          }`}
                        >
                          {conflict
                            ? `${person?.name ?? "?"}, day off`
                            : (person?.name ?? "Needs operator")}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
