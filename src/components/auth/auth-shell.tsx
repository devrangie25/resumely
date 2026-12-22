import {
  AuthBrandPanel,
  type AuthShellVariant,
} from "@/components/auth/auth-brand-panel";
import { AuthFormEntrance } from "@/components/auth/auth-form-entrance";
import { ResumelyLogoMark } from "@/components/brand/resumely-logo";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "cn";

export function AuthShell({
  variant,
  title,
  description,
  children,
  footer,
}: {
  variant: AuthShellVariant;
  title: string;
  description: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <main
        id="main-content"
        className="relative flex min-h-full flex-1 items-center justify-center bg-muted/35 px-4 py-8 sm:py-10 lg:py-12"
      >
        <div className="absolute top-4 right-4 z-20 sm:top-6 sm:right-6">
          <ThemeToggle />
        </div>
        <div
          className={cn(
            "relative w-full max-w-5xl overflow-hidden rounded-3xl border border-border/60 bg-card shadow-[0_24px_80px_-24px_color-mix(in_srgb,var(--primary)_22%,transparent)]",
            "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-500",
          )}
        >
          <div
            className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-accent-purple/25 blur-3xl dark:bg-accent-purple/15"
            aria-hidden
          />
          <div className="grid lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            <AuthBrandPanel
              variant={variant}
              className="hidden min-h-[220px] lg:flex"
            />
            <section className="relative flex flex-col px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
              <header className="mb-8 w-full text-left">
                <ResumelyLogoMark
                  href="/"
                  heightClass="h-10 w-10 sm:h-11 sm:w-11"
                  className="mb-8"
                />
                <h1 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                  {title}
                </h1>
                <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                  {description}
                </p>
              </header>
              <AuthBrandPanel
                variant={variant}
                compact
                className="mb-6 min-h-0 p-5 sm:p-6 lg:hidden"
              />
              <AuthFormEntrance className="flex flex-1 flex-col">
                {children}
                <p className="mt-8 text-left text-sm text-muted-foreground">
                  {footer}
                </p>
              </AuthFormEntrance>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}