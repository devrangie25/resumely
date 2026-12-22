import { ResumelyLogo } from "@/components/brand/resumely-logo";
import { SiteHeaderNav } from "@/components/site-header-nav";
import { createClient } from "@/lib/supabase/server";

export async function SiteHeader() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const isSignedIn = Boolean(data?.claims);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 px-4">
        <ResumelyLogo
          href="/"
          priority
          heightClass="h-5 min-[400px]:h-6 md:h-7"
          className="min-w-0"
        />
        <SiteHeaderNav isSignedIn={isSignedIn} />
      </div>
    </header>
  );
}
