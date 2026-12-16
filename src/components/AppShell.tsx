"use client";

import { AssignSheet } from "@/components/AssignSheet";
import { CrewScreen } from "@/components/CrewScreen";
import { MachineBoard } from "@/components/MachineBoard";
import { MySchedule } from "@/components/MySchedule";
import { Toast } from "@/components/Toast";
import { DemoStoreProvider, useDemoStore } from "@/context/DemoStore";

export function AppShell() {
  return (
    <DemoStoreProvider>
      <AppFrame />
    </DemoStoreProvider>
  );
}

function AppFrame() {
  const { ready, screen, setScreen, resetDemo } = useDemoStore();

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[var(--app-bg)] text-lg font-bold text-stone-800">
        Loading demo…
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--app-bg)] text-stone-950">
      <header className="border-b-2 border-stone-800 bg-[var(--app-header)] px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="mx-auto flex max-w-5xl items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-100">
              Schafer Harvest July 2026
            </p>
            <h1 className="text-2xl font-extrabold leading-tight text-white">
              Harvest Crew Scheduler
            </h1>
          </div>
          <button
            type="button"
            onClick={resetDemo}
            className="min-h-12 shrink-0 rounded-xl border-2 border-amber-200 bg-amber-100 px-3 py-2 text-sm font-extrabold text-amber-950"
          >
            Reset demo
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-4 pb-36 md:pb-8">
        {screen === "board" && <MachineBoard />}
        {screen === "crew" && <CrewScreen />}
        {screen === "mine" && <MySchedule />}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-30 border-t-2 border-stone-800 bg-white pb-[env(safe-area-inset-bottom)] md:static md:border-t-2">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-3 gap-1 p-2">
            <NavButton
              active={screen === "board"}
              onClick={() => setScreen("board")}
              label="Board"
            />
            <NavButton
              active={screen === "crew"}
              onClick={() => setScreen("crew")}
              label="Crew"
            />
            <NavButton
              active={screen === "mine"}
              onClick={() => setScreen("mine")}
              label="My Schedule"
            />
          </div>
          <p className="border-t border-stone-300 px-4 py-1.5 text-center text-xs font-semibold text-stone-600">
            Demo built from your harvest calendar. Machine clearances and
            Operators 1 to 7 are placeholders.
          </p>
        </div>
      </nav>

      <AssignSheet />
      <Toast />
    </div>
  );
}

function NavButton({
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
      className={`min-h-14 rounded-xl border-2 text-base font-extrabold ${
        active
          ? "border-stone-900 bg-stone-900 text-white"
          : "border-stone-400 bg-stone-100 text-stone-800"
      }`}
    >
      {label}
    </button>
  );
}
