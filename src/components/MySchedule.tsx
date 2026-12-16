"use client";

import { useDemoStore } from "@/context/DemoStore";
import { formatDayLabel } from "@/lib/dates";
import {
  getPerson,
  isDayOff,
  machineName,
  shiftsForPerson,
} from "@/lib/schedule";

export function MySchedule() {
  const { state, selectedWorkerId, setSelectedWorkerId } = useDemoStore();
  const worker = selectedWorkerId
    ? getPerson(state, selectedWorkerId)
    : undefined;
  const shifts = selectedWorkerId
    ? shiftsForPerson(state, selectedWorkerId)
    : [];

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-2 block text-base font-extrabold text-stone-900">
          Who are you?
        </span>
        <select
          value={selectedWorkerId ?? ""}
          onChange={(e) => setSelectedWorkerId(e.target.value || null)}
          className="min-h-14 w-full rounded-2xl border-2 border-stone-800 bg-white px-4 text-lg font-bold text-stone-950"
        >
          {state.people.map((person) => (
            <option key={person.id} value={person.id}>
              {person.name}
            </option>
          ))}
        </select>
      </label>

      {worker && (
        <>
          <p className="rounded-xl border-2 border-stone-700 bg-white px-4 py-3 text-base font-semibold text-stone-900">
            Your shifts for Schafer Harvest July 2026
          </p>

          {worker.daysOff.length > 0 && (
            <div className="rounded-2xl border-2 border-stone-500 bg-stone-200 px-4 py-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wide text-stone-700">
                Days off
              </h3>
              <p className="mt-1 text-base font-bold text-stone-900">
                {worker.daysOff.map(formatDayLabel).join(" · ")}
              </p>
            </div>
          )}

          {shifts.length === 0 ? (
            <p className="rounded-2xl border-2 border-dashed border-stone-500 bg-white px-4 py-8 text-center text-base font-semibold text-stone-700">
              No shifts assigned yet.
            </p>
          ) : (
            <ul className="space-y-2">
              {shifts.map((shift) => {
                const off = isDayOff(worker, shift.date);
                return (
                  <li
                    key={shift.id}
                    className={`rounded-2xl border-2 px-4 py-4 ${
                      off
                        ? "border-red-900 bg-red-100"
                        : "border-stone-800 bg-white"
                    }`}
                  >
                    <div className="text-sm font-bold text-stone-600">
                      {formatDayLabel(shift.date)}
                    </div>
                    <div className="mt-1 text-xl font-extrabold text-stone-950">
                      {machineName(shift.machineId)}
                    </div>
                    {off && (
                      <p className="mt-2 text-sm font-bold text-red-900">
                        Marked day off — tell the boss this slot needs cover.
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
