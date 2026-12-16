import type { Assignment, DateKey, Machine, Person } from "@/lib/types";

/**
 * Seed data from "Schafer Harvest July 2026" calendar PDF (Harvest_Calendar_202612.14.26.pdf).
 * Machine and crew names keep exact PDF wording.
 */

export const HARVEST_TITLE = "Schafer Harvest July 2026";

/** Harvest days shown on the PDF (July 13–18 and 20–25, 2026). Sunday Jul 19 not listed. */
export const HARVEST_DATES: DateKey[] = [
  "2026-07-13",
  "2026-07-14",
  "2026-07-15",
  "2026-07-16",
  "2026-07-17",
  "2026-07-18",
  "2026-07-20",
  "2026-07-21",
  "2026-07-22",
  "2026-07-23",
  "2026-07-24",
  "2026-07-25",
];

export const WEEK_STARTS: DateKey[] = ["2026-07-13", "2026-07-20"];

export const MACHINES: Machine[] = [
  { id: "combine-1-s780", name: "Combine 1 S780", sortOrder: 1 },
  { id: "combine-2-s780", name: "Combine 2 S780", sortOrder: 2 },
  { id: "combine-3-x9", name: "Combine 3 X9", sortOrder: 3 },
  { id: "combine-sean", name: "Combine Sean", sortOrder: 4 },
  { id: "grain-cart-1", name: "Grain Cart 1- 9560RT 1", sortOrder: 5 },
  { id: "grain-cart-2", name: "Grain Cart 2- 9560RT 2", sortOrder: 6 },
  { id: "grain-cart-3", name: "Grain Cart 3- 9630T", sortOrder: 7 },
  { id: "grain-cart-4", name: "Grain Cart 4- 9520RX", sortOrder: 8 },
  { id: "maroon-379", name: "Maroon 379", sortOrder: 9 },
  { id: "teal-379", name: "Teal 379", sortOrder: 10 },
  { id: "white-388", name: "White 388", sortOrder: 11 },
  { id: "rental-kw", name: "Rental KW", sortOrder: 12 },
  { id: "sean-pink-lady", name: "Sean Pink Lady", sortOrder: 13 },
  { id: "sprayer", name: "Sprayer", sortOrder: 14 },
  { id: "farm-assist", name: "Farm Assist", sortOrder: 15 },
  { id: "fireman", name: "Fireman", sortOrder: 16 },
];

const M = Object.fromEntries(MACHINES.map((m) => [m.id, m.id])) as Record<
  string,
  string
>;

function person(
  id: string,
  name: string,
  cleared: string[],
  daysOff: DateKey[] = [],
): Person {
  return { id, name, clearedMachineIds: cleared, daysOff };
}

/**
 * Clearances inferred from who ran each machine on the calendar.
 * Placeholder crew (Operator 1–7) get broad clearances so empty slots can be filled in the demo.
 */
export const SEED_PEOPLE: Person[] = [
  person("devin", "Devin", [M["combine-1-s780"]]),
  person("chugger", "Chugger", [
    M["combine-2-s780"],
    M["grain-cart-4"],
  ]),
  person("jerad", "Jerad", [M["combine-2-s780"], M["combine-3-x9"]]),
  person("storm", "Storm", [M["combine-3-x9"]]),
  person("sean", "Sean", [M["combine-sean"]]),
  person("shai-olsen", "Shai Olsen", [M["grain-cart-1"]]),
  person("owen", "Owen", [
    M["grain-cart-2"],
    M["grain-cart-3"],
    M["farm-assist"],
  ]),
  person("brock", "Brock", [
    M["grain-cart-2"],
    M["grain-cart-4"],
    M["farm-assist"],
  ]),
  person("clay", "Clay", [M["maroon-379"]]),
  person("adam", "Adam", [M["teal-379"], M["sean-pink-lady"]]),
  person("pat", "Pat", [M["teal-379"], M["white-388"]]),
  person("skip", "Skip", [M["white-388"]]),
  person("tovah", "Tovah", [M["rental-kw"]]),
  person("gordy", "Gordy", [
    M["combine-2-s780"],
    M["white-388"],
    M["sprayer"],
  ]),
  person("derek", "Derek", [M["fireman"]]),
  person("ryan-a", "Ryan A", [M["grain-cart-1"]]),
  person("eric-a", "Eric A", [M["grain-cart-2"]]),
  person("randy", "Randy", [M["rental-kw"]]),
  // Placeholder crew to reach 25 — not named on the PDF
  person(
    "operator-1",
    "Operator 1",
    [M["grain-cart-3"], M["grain-cart-4"], M["sprayer"], M["farm-assist"]],
    ["2026-07-18"],
  ),
  person("operator-2", "Operator 2", [
    M["white-388"],
    M["teal-379"],
    M["maroon-379"],
  ]),
  person("operator-3", "Operator 3", [
    M["combine-1-s780"],
    M["combine-2-s780"],
    M["combine-3-x9"],
  ]),
  person("operator-4", "Operator 4", [
    M["grain-cart-1"],
    M["grain-cart-2"],
    M["rental-kw"],
  ]),
  person(
    "operator-5",
    "Operator 5",
    [M["sprayer"], M["farm-assist"], M["fireman"]],
    ["2026-07-20", "2026-07-21"],
  ),
  person("operator-6", "Operator 6", [
    M["sean-pink-lady"],
    M["maroon-379"],
    M["teal-379"],
  ]),
  person("operator-7", "Operator 7", [
    M["combine-sean"],
    M["white-388"],
    M["rental-kw"],
  ]),
];

function a(date: DateKey, machineId: string, personId: string): Assignment {
  return {
    id: `${date}__${machineId}`,
    date,
    machineId,
    personId,
  };
}

/** Assignments transcribed from the PDF. Empty cells left unassigned. */
export const SEED_ASSIGNMENTS: Assignment[] = [
  // —— Week of Jul 13–18 ——
  // Combine 1 S780 — Devin all days
  a("2026-07-13", M["combine-1-s780"], "devin"),
  a("2026-07-14", M["combine-1-s780"], "devin"),
  a("2026-07-15", M["combine-1-s780"], "devin"),
  a("2026-07-16", M["combine-1-s780"], "devin"),
  a("2026-07-17", M["combine-1-s780"], "devin"),
  a("2026-07-18", M["combine-1-s780"], "devin"),

  // Combine 2 S780 — Chugger 13–16, Jerad 17–18
  a("2026-07-13", M["combine-2-s780"], "chugger"),
  a("2026-07-14", M["combine-2-s780"], "chugger"),
  a("2026-07-15", M["combine-2-s780"], "chugger"),
  a("2026-07-16", M["combine-2-s780"], "chugger"),
  a("2026-07-17", M["combine-2-s780"], "jerad"),
  a("2026-07-18", M["combine-2-s780"], "jerad"),

  // Combine 3 X9 — Jerad 13–16, Storm 17–18
  a("2026-07-13", M["combine-3-x9"], "jerad"),
  a("2026-07-14", M["combine-3-x9"], "jerad"),
  a("2026-07-15", M["combine-3-x9"], "jerad"),
  a("2026-07-16", M["combine-3-x9"], "jerad"),
  a("2026-07-17", M["combine-3-x9"], "storm"),
  a("2026-07-18", M["combine-3-x9"], "storm"),

  // Combine Sean — Sean all
  a("2026-07-13", M["combine-sean"], "sean"),
  a("2026-07-14", M["combine-sean"], "sean"),
  a("2026-07-15", M["combine-sean"], "sean"),
  a("2026-07-16", M["combine-sean"], "sean"),
  a("2026-07-17", M["combine-sean"], "sean"),
  a("2026-07-18", M["combine-sean"], "sean"),

  // Grain Cart 1 — Shai Olsen all
  a("2026-07-13", M["grain-cart-1"], "shai-olsen"),
  a("2026-07-14", M["grain-cart-1"], "shai-olsen"),
  a("2026-07-15", M["grain-cart-1"], "shai-olsen"),
  a("2026-07-16", M["grain-cart-1"], "shai-olsen"),
  a("2026-07-17", M["grain-cart-1"], "shai-olsen"),
  a("2026-07-18", M["grain-cart-1"], "shai-olsen"),

  // Grain Cart 2 — Owen, Owen, Brock, Owen, Owen, Owen
  a("2026-07-13", M["grain-cart-2"], "owen"),
  a("2026-07-14", M["grain-cart-2"], "owen"),
  a("2026-07-15", M["grain-cart-2"], "brock"),
  a("2026-07-16", M["grain-cart-2"], "owen"),
  a("2026-07-17", M["grain-cart-2"], "owen"),
  a("2026-07-18", M["grain-cart-2"], "owen"),

  // Grain Cart 3 & 4 — empty week 1

  // Maroon 379 — Clay all
  a("2026-07-13", M["maroon-379"], "clay"),
  a("2026-07-14", M["maroon-379"], "clay"),
  a("2026-07-15", M["maroon-379"], "clay"),
  a("2026-07-16", M["maroon-379"], "clay"),
  a("2026-07-17", M["maroon-379"], "clay"),
  a("2026-07-18", M["maroon-379"], "clay"),

  // Teal 379 — Adam 13–17, Pat 18
  a("2026-07-13", M["teal-379"], "adam"),
  a("2026-07-14", M["teal-379"], "adam"),
  a("2026-07-15", M["teal-379"], "adam"),
  a("2026-07-16", M["teal-379"], "adam"),
  a("2026-07-17", M["teal-379"], "adam"),
  a("2026-07-18", M["teal-379"], "pat"),

  // White 388 — Pat 13, Skip 14 (15–18 empty on PDF)
  a("2026-07-13", M["white-388"], "pat"),
  a("2026-07-14", M["white-388"], "skip"),

  // Rental KW — Tovah all
  a("2026-07-13", M["rental-kw"], "tovah"),
  a("2026-07-14", M["rental-kw"], "tovah"),
  a("2026-07-15", M["rental-kw"], "tovah"),
  a("2026-07-16", M["rental-kw"], "tovah"),
  a("2026-07-17", M["rental-kw"], "tovah"),
  a("2026-07-18", M["rental-kw"], "tovah"),

  // Sean Pink Lady — PDF lists Adam on Jul 13, but Adam is already on Teal 379
  // that day. Left empty here so seed data does not double-book.

  // Sprayer — Gordy 13–17 (18 empty)
  a("2026-07-13", M["sprayer"], "gordy"),
  a("2026-07-14", M["sprayer"], "gordy"),
  a("2026-07-15", M["sprayer"], "gordy"),
  a("2026-07-16", M["sprayer"], "gordy"),
  a("2026-07-17", M["sprayer"], "gordy"),

  // Farm Assist — Brock, Brock, Owen, Brock, Brock, Brock
  a("2026-07-13", M["farm-assist"], "brock"),
  a("2026-07-14", M["farm-assist"], "brock"),
  a("2026-07-15", M["farm-assist"], "owen"),
  a("2026-07-16", M["farm-assist"], "brock"),
  a("2026-07-17", M["farm-assist"], "brock"),
  a("2026-07-18", M["farm-assist"], "brock"),

  // Fireman — Derek all
  a("2026-07-13", M["fireman"], "derek"),
  a("2026-07-14", M["fireman"], "derek"),
  a("2026-07-15", M["fireman"], "derek"),
  a("2026-07-16", M["fireman"], "derek"),
  a("2026-07-17", M["fireman"], "derek"),
  a("2026-07-18", M["fireman"], "derek"),

  // —— Week of Jul 20–25 ——
  // Combine 1 S780 — Devin
  a("2026-07-20", M["combine-1-s780"], "devin"),
  a("2026-07-21", M["combine-1-s780"], "devin"),
  a("2026-07-22", M["combine-1-s780"], "devin"),
  a("2026-07-23", M["combine-1-s780"], "devin"),
  a("2026-07-24", M["combine-1-s780"], "devin"),
  a("2026-07-25", M["combine-1-s780"], "devin"),

  // Combine 2 S780 — Gordy 20–22, Chugger 23–25
  a("2026-07-20", M["combine-2-s780"], "gordy"),
  a("2026-07-21", M["combine-2-s780"], "gordy"),
  a("2026-07-22", M["combine-2-s780"], "gordy"),
  a("2026-07-23", M["combine-2-s780"], "chugger"),
  a("2026-07-24", M["combine-2-s780"], "chugger"),
  a("2026-07-25", M["combine-2-s780"], "chugger"),

  // Combine 3 X9 — Jerad
  a("2026-07-20", M["combine-3-x9"], "jerad"),
  a("2026-07-21", M["combine-3-x9"], "jerad"),
  a("2026-07-22", M["combine-3-x9"], "jerad"),
  a("2026-07-23", M["combine-3-x9"], "jerad"),
  a("2026-07-24", M["combine-3-x9"], "jerad"),
  a("2026-07-25", M["combine-3-x9"], "jerad"),

  // Combine Sean — Sean
  a("2026-07-20", M["combine-sean"], "sean"),
  a("2026-07-21", M["combine-sean"], "sean"),
  a("2026-07-22", M["combine-sean"], "sean"),
  a("2026-07-23", M["combine-sean"], "sean"),
  a("2026-07-24", M["combine-sean"], "sean"),
  a("2026-07-25", M["combine-sean"], "sean"),

  // Grain Cart 1 — Ryan A
  a("2026-07-20", M["grain-cart-1"], "ryan-a"),
  a("2026-07-21", M["grain-cart-1"], "ryan-a"),
  a("2026-07-22", M["grain-cart-1"], "ryan-a"),
  a("2026-07-23", M["grain-cart-1"], "ryan-a"),
  a("2026-07-24", M["grain-cart-1"], "ryan-a"),
  a("2026-07-25", M["grain-cart-1"], "ryan-a"),

  // Grain Cart 2 — Eric A
  a("2026-07-20", M["grain-cart-2"], "eric-a"),
  a("2026-07-21", M["grain-cart-2"], "eric-a"),
  a("2026-07-22", M["grain-cart-2"], "eric-a"),
  a("2026-07-23", M["grain-cart-2"], "eric-a"),
  a("2026-07-24", M["grain-cart-2"], "eric-a"),
  a("2026-07-25", M["grain-cart-2"], "eric-a"),

  // Grain Cart 3 — Owen
  a("2026-07-20", M["grain-cart-3"], "owen"),
  a("2026-07-21", M["grain-cart-3"], "owen"),
  a("2026-07-22", M["grain-cart-3"], "owen"),
  a("2026-07-23", M["grain-cart-3"], "owen"),
  a("2026-07-24", M["grain-cart-3"], "owen"),
  a("2026-07-25", M["grain-cart-3"], "owen"),

  // Grain Cart 4 — Chugger 20, Chugger (from "Chugger & Brock") 21, Brock 22–25
  a("2026-07-20", M["grain-cart-4"], "chugger"),
  a("2026-07-21", M["grain-cart-4"], "chugger"),
  a("2026-07-22", M["grain-cart-4"], "brock"),
  a("2026-07-23", M["grain-cart-4"], "brock"),
  a("2026-07-24", M["grain-cart-4"], "brock"),
  a("2026-07-25", M["grain-cart-4"], "brock"),

  // Maroon 379 — Clay
  a("2026-07-20", M["maroon-379"], "clay"),
  a("2026-07-21", M["maroon-379"], "clay"),
  a("2026-07-22", M["maroon-379"], "clay"),
  a("2026-07-23", M["maroon-379"], "clay"),
  a("2026-07-24", M["maroon-379"], "clay"),
  a("2026-07-25", M["maroon-379"], "clay"),

  // Teal 379 — Pat
  a("2026-07-20", M["teal-379"], "pat"),
  a("2026-07-21", M["teal-379"], "pat"),
  a("2026-07-22", M["teal-379"], "pat"),
  a("2026-07-23", M["teal-379"], "pat"),
  a("2026-07-24", M["teal-379"], "pat"),
  a("2026-07-25", M["teal-379"], "pat"),

  // White 388 — Skip 20–22, Gordy 23–25
  a("2026-07-20", M["white-388"], "skip"),
  a("2026-07-21", M["white-388"], "skip"),
  a("2026-07-22", M["white-388"], "skip"),
  a("2026-07-23", M["white-388"], "gordy"),
  a("2026-07-24", M["white-388"], "gordy"),
  a("2026-07-25", M["white-388"], "gordy"),

  // Rental KW — Tovah 20, Randy 21, Tovah 22–25
  a("2026-07-20", M["rental-kw"], "tovah"),
  a("2026-07-21", M["rental-kw"], "randy"),
  a("2026-07-22", M["rental-kw"], "tovah"),
  a("2026-07-23", M["rental-kw"], "tovah"),
  a("2026-07-24", M["rental-kw"], "tovah"),
  a("2026-07-25", M["rental-kw"], "tovah"),

  // Sean Pink Lady — Adam all week 2
  a("2026-07-20", M["sean-pink-lady"], "adam"),
  a("2026-07-21", M["sean-pink-lady"], "adam"),
  a("2026-07-22", M["sean-pink-lady"], "adam"),
  a("2026-07-23", M["sean-pink-lady"], "adam"),
  a("2026-07-24", M["sean-pink-lady"], "adam"),
  a("2026-07-25", M["sean-pink-lady"], "adam"),

  // Sprayer — empty week 2

  // Farm Assist — Brock on 20 only
  a("2026-07-20", M["farm-assist"], "brock"),

  // Fireman — Derek
  a("2026-07-20", M["fireman"], "derek"),
  a("2026-07-21", M["fireman"], "derek"),
  a("2026-07-22", M["fireman"], "derek"),
  a("2026-07-23", M["fireman"], "derek"),
  a("2026-07-24", M["fireman"], "derek"),
  a("2026-07-25", M["fireman"], "derek"),
];

export function createSeedState() {
  return {
    people: structuredClone(SEED_PEOPLE),
    assignments: structuredClone(SEED_ASSIGNMENTS),
  };
}
