"use client";

import { useEffect, useState, type ReactNode } from "react";

import { ensureGuestSession } from "@/lib/guest/repository";

export function GuestSessionProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void ensureGuestSession().then(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <p className="px-4 py-8 text-sm text-muted-foreground" aria-live="polite">
        Preparing guest session…
      </p>
    );
  }

  return children;
}