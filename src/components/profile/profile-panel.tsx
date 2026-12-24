import type { ReactNode } from "react";

import { cn } from "cn";

/** Matches ProfileHero outer padding and border treatment. */
export const profilePanelClassName =
  "min-w-0 overflow-hidden rounded-xl border bg-card p-4 sm:p-6";

export function ProfilePanel({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn(profilePanelClassName, className)}>
      <header className="grid gap-1">
        <h2 className="font-heading text-base leading-snug font-medium">
          {title}
        </h2>
        {description ? (
          <p className="text-sm text-muted-foreground">{description}</p>
        ) : null}
      </header>
      <div className="mt-4">{children}</div>
    </section>
  );
}