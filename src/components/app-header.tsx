import { AppHeaderNav } from "@/components/app-header-nav";
import { ResumelyLogo } from "@/components/brand/resumely-logo";
import { isSuperAdmin } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";

export async function AppHeader({ email }: { email?: string }) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const resolvedEmail =
    email ??
    (typeof data?.claims?.email === "string" ? data.claims.email : undefined);
  const showAdmin = isSuperAdmin(data?.claims);

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 px-4">
        <ResumelyLogo
          href="/dashboard"
          heightClass="h-5 min-[400px]:h-6 md:h-7"
          className="min-w-0"
        />
        <AppHeaderNav email={resolvedEmail} showAdmin={showAdmin} />
      </div>
    </header>
  );
}
