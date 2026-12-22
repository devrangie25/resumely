import { ResumelyLogo } from "@/components/brand/resumely-logo";
import { GuestHeaderNav } from "@/components/guest/guest-header-nav";

export function GuestHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 px-4">
        <ResumelyLogo
          href="/"
          heightClass="h-5 min-[400px]:h-6 md:h-7"
          className="min-w-0"
        />
        <GuestHeaderNav />
      </div>
    </header>
  );
}