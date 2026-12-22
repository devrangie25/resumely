import { Calendar } from "lucide-react";
import type { Metadata } from "next";

import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { loadAdminDashboard } from "@/lib/admin/load-dashboard";
import { privateAppMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  title: "Admin",
  ...privateAppMetadata,
};

export default async function AdminPage() {
  const { data, error } = await loadAdminDashboard();

  return (
    <main id="main-content" className="flex-1 px-3 py-6 sm:px-4 lg:px-6">
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Superadmin
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            First-party usage across registered users, resumes, downloads, and
            email sends.
          </p>
          {error ? (
            <p className="mt-3 text-sm text-destructive">
              {error}. Sign out and sign back in if you just received admin
              access.
            </p>
          ) : null}
        </div>
        <p className="inline-flex w-fit items-center gap-1.5 rounded-lg border bg-card px-2.5 py-1.5 text-xs text-muted-foreground">
          <Calendar className="size-3.5" aria-hidden />
          Last 30 days
        </p>
      </div>
      <AdminDashboard data={data} />
    </main>
  );
}
