import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export function LandingFinalCta() {
  return (
    <section className="border-t">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 px-6 py-12 text-center shadow-lg sm:px-10 sm:py-14">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.08),transparent_40%)]"
            aria-hidden
          />
          <div className="relative">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Start your free resume builder session today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-primary-50/95 sm:text-base">
              Create a resume online in minutes — guest mode needs no
              registration, and accounts add cloud backup when you need it.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/guest"
                data-analytics-event="cta_create_resume"
                className={buttonVariants({
                  size: "lg",
                  variant: "secondary",
                  className:
                    "border-0 bg-white text-primary-700 hover:bg-primary-50 hover:text-primary-800 dark:bg-white dark:text-primary-700 dark:hover:bg-primary-100 dark:hover:text-primary-800",
                })}
              >
                Create your resume for free
              </Link>
              <Link
                href="/register"
                data-analytics-event="cta_register"
                className={buttonVariants({
                  size: "lg",
                  variant: "outline",
                  className:
                    "border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white",
                })}
              >
                Create account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}