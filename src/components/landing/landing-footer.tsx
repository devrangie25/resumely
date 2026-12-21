import Link from "next/link";

export function LandingFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-heading text-base font-medium">Resumely</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            Free resume builder for job seekers, graduates, and career changers.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link
            href="/resume-templates"
            className="text-muted-foreground hover:text-foreground"
          >
            Resume templates
          </Link>
          <Link
            href="/ats-friendly-resume-templates"
            className="text-muted-foreground hover:text-foreground"
          >
            ATS-friendly templates
          </Link>
          <Link
            href="/guest"
            className="text-muted-foreground hover:text-foreground"
            data-analytics-event="cta_guest"
          >
            Build as guest
          </Link>
          <Link
            href="/register"
            className="text-muted-foreground hover:text-foreground"
            data-analytics-event="cta_register"
          >
            Create account
          </Link>
          <Link href="/login" className="text-muted-foreground hover:text-foreground">
            Sign in
          </Link>
        </nav>
      </div>
    </footer>
  );
}