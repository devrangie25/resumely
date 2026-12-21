import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export function GuestHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="font-heading text-base font-semibold tracking-tight text-primary"
        >
          Resumely
        </Link>
        <nav aria-label="Primary">
          <Link
            href="/guest"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            My resumes
          </Link>
        </nav>
      </div>
    </header>
  );
}