import type { ReactNode } from "react";

import { cn } from "cn";

type AuthFormEntranceProps = {
  children: ReactNode;
  className?: string;
};

/** Entrance uses CSS `motion-safe:` only so content is never hidden while JS chunks load. */
export function AuthFormEntrance({ children, className }: AuthFormEntranceProps) {
  return (
    <div
      className={cn(
        "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500 motion-safe:delay-150",
        className,
      )}
    >
      {children}
    </div>
  );
}