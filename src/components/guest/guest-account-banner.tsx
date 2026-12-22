"use client";

import Link from "next/link";
import { CloudIcon } from "lucide-react";
import { useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const DISMISS_KEY = "resumely.guestBannerDismissed";

export function GuestAccountBanner({
  variant = "default",
  className,
}: {
  variant?: "default" | "compact";
  className?: string;
}) {
  const [dismissed, setDismissed] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }
    return window.sessionStorage.getItem(DISMISS_KEY) === "1";
  });

  if (dismissed && variant === "default") {
    return null;
  }

  function dismiss() {
    window.sessionStorage.setItem(DISMISS_KEY, "1");
    setDismissed(true);
  }

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "flex flex-col gap-3 rounded-lg border bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between",
          className,
        )}
        role="status"
      >
        <p className="text-sm text-muted-foreground">
          Create an account to store your resume in the cloud.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/register?next=/dashboard"
            className={buttonVariants({ size: "sm" })}
          >
            Create account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-xl border border-primary/15 bg-gradient-to-r from-primary/8 via-background to-background px-4 py-4 sm:px-5 sm:py-4",
        className,
      )}
      aria-label="Cloud storage"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <CloudIcon className="size-5" aria-hidden />
          </div>
          <div>
            <p className="font-medium text-foreground">
              Create an account to store your resume in the cloud
            </p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Back up your work and open it from any device when you sign in.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
          <Link
            href="/register?next=/dashboard"
            className={buttonVariants({ size: "sm" })}
          >
            Create account
          </Link>
          <Link
            href="/login?next=/dashboard"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Sign in
          </Link>
          <Button type="button" variant="ghost" size="sm" onClick={dismiss}>
            Maybe later
          </Button>
        </div>
      </div>
    </section>
  );
}