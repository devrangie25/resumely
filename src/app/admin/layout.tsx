import type { ReactNode } from "react";
import { redirect } from "next/navigation";

import { AdminShell } from "@/components/admin/admin-shell";
import { isAdmin } from "@/lib/admin/auth";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const { data: userData } = await supabase.auth.getUser();

  if (!isAdmin(claimsData?.claims)) {
    redirect("/dashboard");
  }

  return <AdminShell email={userData.user?.email}>{children}</AdminShell>;
}
