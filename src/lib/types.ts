export type DateKey = string; // YYYY-MM-DD

export type Machine = {
  id: string;
  name: string;
  sortOrder: number;
};

export type Person = {
  id: string;
  name: string;
  /** Machine ids this person is cleared to operate */
  clearedMachineIds: string[];
  /** Dates the person is off / unavailable */
  daysOff: DateKey[];
};

/** One operator assigned to one machine on one day */
export type Assignment = {
  id: string;
  date: DateKey;
  machineId: string;
  personId: string;
};

export type DemoState = {
  people: Person[];
  assignments: Assignment[];
};

export type ViewMode = "day" | "week";

export type Screen = "board" | "crew" | "mine";

export type AssignBlockReason =
  | "Day off"
  | `Already on ${string}`
  | "Not cleared";
