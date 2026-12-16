import { createSeedState } from "@/data/seed";
import type { DemoState } from "@/lib/types";

const STORAGE_KEY = "harvest-crew-scheduler:v1";

export function loadState(): DemoState {
  if (typeof window === "undefined") {
    return createSeedState();
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedState();
    const parsed = JSON.parse(raw) as DemoState;
    if (!parsed?.people || !parsed?.assignments) return createSeedState();
    return parsed;
  } catch {
    return createSeedState();
  }
}

export function saveState(state: DemoState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState(): DemoState {
  const seed = createSeedState();
  saveState(seed);
  return seed;
}
