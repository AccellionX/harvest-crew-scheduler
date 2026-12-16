"use client";

import { useDemoStore } from "@/context/DemoStore";

export function Toast() {
  const { toast } = useDemoStore();
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 left-1/2 z-50 w-[min(92vw,28rem)] -translate-x-1/2 rounded-xl border-2 border-amber-900 bg-amber-50 px-4 py-3 text-center text-base font-semibold text-amber-950 shadow-lg md:bottom-8"
    >
      {toast}
    </div>
  );
}
