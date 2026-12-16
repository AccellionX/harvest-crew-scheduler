"use client";

import { HARVEST_DATES, MACHINES } from "@/data/seed";
import { useDemoStore } from "@/context/DemoStore";
import { formatDayShort } from "@/lib/dates";
import { assignmentForPerson, isDayOff } from "@/lib/schedule";

export function CrewScreen() {
  const { state, toggleOff } = useDemoStore();

  return (
    <div className="space-y-3">
      <p className="text-base font-semibold text-stone-800">
        Tap a day to mark off or available. Assigned days that go off turn red
        on the board.
      </p>

      {state.people.map((person) => {
        const machines = MACHINES.filter((m) =>
          person.clearedMachineIds.includes(m.id),
        );

        return (
          <article
            key={person.id}
            className="rounded-2xl border-2 border-stone-700 bg-white p-4"
          >
            <h2 className="text-xl font-extrabold text-stone-950">
              {person.name}
            </h2>
            <p className="mt-1 text-sm font-semibold text-stone-700">
              Can run:{" "}
              {machines.length
                ? machines.map((m) => m.name).join(", ")
                : "None"}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {HARVEST_DATES.map((date) => {
                const off = isDayOff(person, date);
                const assigned = assignmentForPerson(state, date, person.id);
                const conflict = off && !!assigned;

                return (
                  <button
                    key={date}
                    type="button"
                    onClick={() => toggleOff(person.id, date)}
                    className={`min-h-12 min-w-[4.5rem] rounded-xl border-2 px-2 py-2 text-xs font-extrabold ${
                      conflict
                        ? "border-red-900 bg-red-200 text-red-950"
                        : off
                          ? "border-stone-600 bg-stone-400 text-stone-950"
                          : "border-emerald-800 bg-emerald-100 text-emerald-950"
                    }`}
                    title={
                      conflict
                        ? "Day off but still assigned"
                        : off
                          ? "Day off — tap to make available"
                          : "Available — tap to mark day off"
                    }
                  >
                    <div>{formatDayShort(date)}</div>
                    <div className="mt-0.5">
                      {conflict ? "Off+job" : off ? "Off" : "In"}
                    </div>
                  </button>
                );
              })}
            </div>
          </article>
        );
      })}
    </div>
  );
}
