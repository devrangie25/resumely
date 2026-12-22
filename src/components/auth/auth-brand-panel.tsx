"use client";

import { useEffect, useRef } from "react";

import { AuthCareerIllustration } from "@/components/auth/auth-career-illustration";
import { usePrefersReducedMotion } from "@/components/landing/use-prefers-reduced-motion";
import { cn } from "cn";

const COPY = {
  login: {
    headline: "Build resumes that open doors",
    body: "Craft a polished CV, choose pro templates, and download PDFs ready for your next opportunity.",
  },
  register: {
    headline: "Start your career story today",
    body: "Create a free account to save resumes, switch devices, and land interviews with confidence.",
  },
  forgot: {
    headline: "Back on track in minutes",
    body: "Reset your password securely and return to refining the resume that represents you best.",
  },
  reset: {
    headline: "Secure your account",
    body: "Choose a strong new password to keep your resumes and profile protected.",
  },
} as const;

export type AuthShellVariant = keyof typeof COPY;

type AuthBrandPanelProps = {
  variant: AuthShellVariant;
  className?: string;
  compact?: boolean;
};

export function AuthBrandPanel({
  variant,
  className,
  compact = false,
}: AuthBrandPanelProps) {
  const reduceMotion = usePrefersReducedMotion();
  const illustrationRef = useRef<HTMLDivElement>(null);
  const copy = COPY[variant];

  useEffect(() => {
    if (reduceMotion) return;
    const node = illustrationRef.current;
    if (!node) return;

    let cancelled = false;
    void import("animejs").then(({ animate }) => {
      if (cancelled) return;
      animate(node, {
        translateY: [0, -10],
        duration: 2800,
        ease: "inOut(2)",
        alternate: true,
        loop: true,
      });
    });

    return () => {
      cancelled = true;
    };
  }, [reduceMotion]);

  return (
    <aside
      className={cn(
        "relative flex flex-col justify-between overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8 lg:m-4 lg:min-h-[min(640px,calc(100vh-6rem))] lg:p-10",
        className,
      )}
    >
      <div className="relative z-10 max-w-sm">
        <p
          className={cn(
            "font-heading font-semibold tracking-tight text-balance",
            compact ? "text-lg" : "text-2xl sm:text-3xl",
          )}
        >
          {copy.headline}
        </p>
        {compact ? null : (
          <p className="mt-3 text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
            {copy.body}
          </p>
        )}
      </div>
      <div
        ref={illustrationRef}
        className={cn(
          "relative z-10 mx-auto w-full text-primary-foreground will-change-transform",
          compact
            ? "mt-4 max-w-[200px]"
            : "mt-8 max-w-[min(100%,320px)] lg:mt-10 lg:max-w-[360px]",
        )}
      >
        <AuthCareerIllustration className="h-auto w-full drop-shadow-lg" />
      </div>
      <div
        className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-primary-foreground/10 blur-3xl"
        aria-hidden
      />
    </aside>
  );
}