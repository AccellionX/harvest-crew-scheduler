import { MACHINES } from "@/data/seed";
import type {
  AssignBlockReason,
  Assignment,
  DateKey,
  DemoState,
  Person,
} from "@/lib/types";

export function machineName(machineId: string): string {
  return MACHINES.find((m) => m.id === machineId)?.name ?? machineId;
}

export function getPerson(state: DemoState, personId: string): Person | undefined {
  return state.people.find((p) => p.id === personId);
}

export function assignmentForMachine(
  state: DemoState,
  date: DateKey,
  machineId: string,
): Assignment | undefined {
  return state.assignments.find(
    (a) => a.date === date && a.machineId === machineId,
  );
}

export function assignmentForPerson(
  state: DemoState,
  date: DateKey,
  personId: string,
): Assignment | undefined {
  return state.assignments.find(
    (a) => a.date === date && a.personId === personId,
  );
}

export function isDayOff(person: Person, date: DateKey): boolean {
  return person.daysOff.includes(date);
}

export function isCleared(person: Person, machineId: string): boolean {
  return person.clearedMachineIds.includes(machineId);
}

/** Slot is conflicted when assigned person marked that day off. */
export function isConflictSlot(
  state: DemoState,
  date: DateKey,
  machineId: string,
): boolean {
  const assignment = assignmentForMachine(state, date, machineId);
  if (!assignment) return false;
  const person = getPerson(state, assignment.personId);
  if (!person) return false;
  return isDayOff(person, date);
}

export function coverageForDay(
  state: DemoState,
  date: DateKey,
): { covered: number; total: number } {
  const total = MACHINES.length;
  let covered = 0;
  for (const machine of MACHINES) {
    const assignment = assignmentForMachine(state, date, machine.id);
    if (assignment && !isConflictSlot(state, date, machine.id)) {
      covered += 1;
    }
  }
  return { covered, total };
}

export function coverageForWeek(
  state: DemoState,
  dates: DateKey[],
): { covered: number; total: number } {
  let covered = 0;
  let total = 0;
  for (const date of dates) {
    const day = coverageForDay(state, date);
    covered += day.covered;
    total += day.total;
  }
  return { covered, total };
}

/** Sort order: Available, Already on, Day off, Not cleared. */
export function assignSortRank(reason: AssignBlockReason | null): number {
  if (reason === null) return 0;
  if (reason.startsWith("Already on")) return 1;
  if (reason === "Day off") return 2;
  return 3; // Not cleared
}

export function blockReason(
  state: DemoState,
  date: DateKey,
  machineId: string,
  person: Person,
): AssignBlockReason | null {
  if (isDayOff(person, date)) return "Day off";
  if (!isCleared(person, machineId)) return "Not cleared";
  const existing = assignmentForPerson(state, date, person.id);
  if (existing && existing.machineId !== machineId) {
    return `Already on ${machineName(existing.machineId)}`;
  }
  return null;
}

export function canAssign(
  state: DemoState,
  date: DateKey,
  machineId: string,
  personId: string,
): { ok: true } | { ok: false; message: string } {
  const person = getPerson(state, personId);
  if (!person) return { ok: false, message: "Person not found." };

  const reason = blockReason(state, date, machineId, person);
  if (reason === "Day off") {
    return { ok: false, message: `${person.name} is off that day.` };
  }
  if (reason === "Not cleared") {
    return {
      ok: false,
      message: `${person.name} is not cleared for ${machineName(machineId)}.`,
    };
  }
  if (reason?.startsWith("Already on")) {
    return {
      ok: false,
      message: `${person.name} is already assigned to ${reason.replace("Already on ", "")}.`,
    };
  }

  const machineTaken = assignmentForMachine(state, date, machineId);
  if (machineTaken && machineTaken.personId !== personId) {
    const other = getPerson(state, machineTaken.personId);
    return {
      ok: false,
      message: `${machineName(machineId)} is already assigned to ${other?.name ?? "someone"}. Clear the slot first.`,
    };
  }

  return { ok: true };
}

export function assignPerson(
  state: DemoState,
  date: DateKey,
  machineId: string,
  personId: string,
): DemoState | { error: string } {
  const check = canAssign(state, date, machineId, personId);
  if (!check.ok) return { error: check.message };

  const withoutMachine = state.assignments.filter(
    (a) => !(a.date === date && a.machineId === machineId),
  );
  const withoutPerson = withoutMachine.filter(
    (a) => !(a.date === date && a.personId === personId),
  );

  return {
    ...state,
    assignments: [
      ...withoutPerson,
      {
        id: `${date}__${machineId}`,
        date,
        machineId,
        personId,
      },
    ],
  };
}

export function clearAssignment(
  state: DemoState,
  date: DateKey,
  machineId: string,
): DemoState {
  return {
    ...state,
    assignments: state.assignments.filter(
      (a) => !(a.date === date && a.machineId === machineId),
    ),
  };
}

export function toggleDayOff(
  state: DemoState,
  personId: string,
  date: DateKey,
): DemoState {
  return {
    ...state,
    people: state.people.map((p) => {
      if (p.id !== personId) return p;
      const off = p.daysOff.includes(date);
      return {
        ...p,
        daysOff: off
          ? p.daysOff.filter((d) => d !== date)
          : [...p.daysOff, date].sort(),
      };
    }),
  };
}

export function shiftsForPerson(
  state: DemoState,
  personId: string,
): Assignment[] {
  return state.assignments
    .filter((a) => a.personId === personId)
    .sort((a, b) => a.date.localeCompare(b.date));
}
