"use client";

import { MACHINES } from "@/data/seed";
import { useDemoStore } from "@/context/DemoStore";
import { formatDayLabel } from "@/lib/dates";
import {
  assignmentForMachine,
  assignSortRank,
  blockReason,
  getPerson,
} from "@/lib/schedule";

export function AssignSheet() {
  const {
    state,
    assignTarget,
    closeAssign,
    assign,
    clearSlot,
  } = useDemoStore();

  if (!assignTarget) return null;

  const machine = MACHINES.find((m) => m.id === assignTarget.machineId);
  const current = assignmentForMachine(
    state,
    assignTarget.date,
    assignTarget.machineId,
  );
  const currentPerson = current
    ? getPerson(state, current.personId)
    : undefined;

  const ranked = [...state.people].sort((a, b) => {
    const ra = blockReason(state, assignTarget.date, assignTarget.machineId, a);
    const rb = blockReason(state, assignTarget.date, assignTarget.machineId, b);
    const rankDiff = assignSortRank(ra) - assignSortRank(rb);
    if (rankDiff !== 0) return rankDiff;
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-stone-950/60"
        onClick={closeAssign}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="assign-title"
        className="relative z-10 flex max-h-[88vh] w-full max-w-lg flex-col rounded-t-3xl border-2 border-stone-900 bg-[var(--app-bg)] shadow-2xl sm:rounded-3xl"
      >
        <div className="border-b-2 border-stone-300 px-4 py-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-stone-600">
                {formatDayLabel(assignTarget.date)}
              </p>
              <h2
                id="assign-title"
                className="text-xl font-extrabold text-stone-950"
              >
                {machine?.name ?? "Machine"}
              </h2>
              <p className="mt-1 text-sm font-semibold text-stone-700">
                {currentPerson
                  ? `Now: ${currentPerson.name}`
                  : "Empty, needs operator"}
              </p>
            </div>
            <button
              type="button"
              onClick={closeAssign}
              className="min-h-12 min-w-12 rounded-xl border-2 border-stone-500 bg-white text-base font-bold text-stone-900"
            >
              ✕
            </button>
          </div>
          {current && (
            <button
              type="button"
              onClick={clearSlot}
              className="mt-3 min-h-12 w-full rounded-xl border-2 border-stone-700 bg-white text-base font-bold text-stone-900"
            >
              Clear slot
            </button>
          )}
        </div>

        <ul className="flex-1 space-y-2 overflow-y-auto px-4 py-3">
          {ranked.map((person) => {
            const reason = blockReason(
              state,
              assignTarget.date,
              assignTarget.machineId,
              person,
            );
            const available = reason === null;
            const alreadyOn = reason?.startsWith("Already on") ?? false;
            const isCurrent = current?.personId === person.id;

            return (
              <li key={person.id}>
                <button
                  type="button"
                  disabled={!available}
                  onClick={() => assign(person.id)}
                  className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left ${
                    available
                      ? "border-emerald-800 bg-emerald-50 text-stone-950"
                      : alreadyOn
                        ? "cursor-not-allowed border-amber-700 bg-amber-100 text-amber-950"
                        : "cursor-not-allowed border-stone-300 bg-stone-200 text-stone-500"
                  } ${isCurrent ? "ring-2 ring-emerald-700 ring-offset-2" : ""}`}
                >
                  <span className="text-base font-extrabold">{person.name}</span>
                  <span
                    className={`shrink-0 text-sm font-semibold ${
                      alreadyOn ? "text-amber-900" : ""
                    }`}
                  >
                    {isCurrent
                      ? "Assigned"
                      : available
                        ? "Assign"
                        : reason}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
