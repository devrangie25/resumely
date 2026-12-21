import { redirect } from "next/navigation";

import { GuestHeader } from "@/components/guest/guest-header";
import { GuestSessionProvider } from "@/components/guest/guest-session-provider";
import { createClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Guest builder · Resumely",
};

export default async function GuestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (data?.claims) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-full flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <GuestHeader />
      <GuestSessionProvider>
        <main id="main-content" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
          {children}
        </main>
      </GuestSessionProvider>
    </div>
  );
}