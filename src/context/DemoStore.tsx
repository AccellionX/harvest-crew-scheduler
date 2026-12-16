"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { HARVEST_DATES } from "@/data/seed";
import {
  assignPerson,
  clearAssignment,
  toggleDayOff,
} from "@/lib/schedule";
import { loadState, resetState, saveState } from "@/lib/storage";
import type {
  DateKey,
  DemoState,
  Screen,
  ViewMode,
} from "@/lib/types";

type AssignTarget = { date: DateKey; machineId: string } | null;

type DemoStoreValue = {
  ready: boolean;
  state: DemoState;
  selectedDate: DateKey;
  setSelectedDate: (date: DateKey) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  screen: Screen;
  setScreen: (screen: Screen) => void;
  assignTarget: AssignTarget;
  openAssign: (date: DateKey, machineId: string) => void;
  closeAssign: () => void;
  selectedWorkerId: string | null;
  setSelectedWorkerId: (id: string | null) => void;
  toast: string | null;
  showToast: (message: string) => void;
  assign: (personId: string) => void;
  clearSlot: () => void;
  toggleOff: (personId: string, date: DateKey) => void;
  resetDemo: () => void;
};

const DemoStoreContext = createContext<DemoStoreValue | null>(null);

export function DemoStoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<DemoState>(() => loadState());
  const [selectedDate, setSelectedDate] = useState<DateKey>(HARVEST_DATES[0]);
  const [viewMode, setViewMode] = useState<ViewMode>("day");
  const [screen, setScreen] = useState<Screen>("board");
  const [assignTarget, setAssignTarget] = useState<AssignTarget>(null);
  const [selectedWorkerId, setSelectedWorkerId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const loaded = loadState();
    setState(loaded);
    if (!selectedWorkerId && loaded.people[0]) {
      setSelectedWorkerId(loaded.people[0].id);
    }
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveState(state);
  }, [state, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const openAssign = useCallback((date: DateKey, machineId: string) => {
    setAssignTarget({ date, machineId });
  }, []);

  const closeAssign = useCallback(() => setAssignTarget(null), []);

  const assign = useCallback(
    (personId: string) => {
      if (!assignTarget) return;
      const result = assignPerson(
        state,
        assignTarget.date,
        assignTarget.machineId,
        personId,
      );
      if ("error" in result) {
        showToast(result.error);
        return;
      }
      setState(result);
      setAssignTarget(null);
    },
    [assignTarget, showToast, state],
  );

  const clearSlot = useCallback(() => {
    if (!assignTarget) return;
    setState(
      clearAssignment(state, assignTarget.date, assignTarget.machineId),
    );
    setAssignTarget(null);
  }, [assignTarget, state]);

  const toggleOff = useCallback((personId: string, date: DateKey) => {
    setState((prev) => toggleDayOff(prev, personId, date));
  }, []);

  const resetDemo = useCallback(() => {
    const seed = resetState();
    setState(seed);
    setSelectedDate(HARVEST_DATES[0]);
    setViewMode("day");
    setScreen("board");
    setAssignTarget(null);
    setSelectedWorkerId(seed.people[0]?.id ?? null);
    showToast("Demo reset to sample data.");
  }, [showToast]);

  const value = useMemo<DemoStoreValue>(
    () => ({
      ready,
      state,
      selectedDate,
      setSelectedDate,
      viewMode,
      setViewMode,
      screen,
      setScreen,
      assignTarget,
      openAssign,
      closeAssign,
      selectedWorkerId,
      setSelectedWorkerId,
      toast,
      showToast,
      assign,
      clearSlot,
      toggleOff,
      resetDemo,
    }),
    [
      ready,
      state,
      selectedDate,
      viewMode,
      screen,
      assignTarget,
      openAssign,
      closeAssign,
      selectedWorkerId,
      toast,
      showToast,
      assign,
      clearSlot,
      toggleOff,
      resetDemo,
    ],
  );

  return (
    <DemoStoreContext.Provider value={value}>
      {children}
    </DemoStoreContext.Provider>
  );
}

export function useDemoStore(): DemoStoreValue {
  const ctx = useContext(DemoStoreContext);
  if (!ctx) throw new Error("useDemoStore must be used within DemoStoreProvider");
  return ctx;
}
