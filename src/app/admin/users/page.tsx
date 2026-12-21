import type { Metadata } from "next";

import { AdminUsersTable } from "@/components/admin/admin-users-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { loadAdminDashboard } from "@/lib/admin/load-dashboard";
import { privateAppMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  title: "Admin users",
  ...privateAppMetadata,
};

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim().toLowerCase() ?? "";
  const { data, error } = await loadAdminDashboard();
  const users = query
    ? data.users.filter((user) => {
        const haystack = `${user.full_name ?? ""} ${user.email ?? ""}`.toLowerCase();
        return haystack.includes(query);
      })
    : data.users;

  return (
    <main id="main-content" className="flex-1 px-3 py-6 sm:px-4 lg:px-6">
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Users
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Resume inventory plus first-party event counts per account.
        </p>
        {error ? (
          <p className="mt-3 text-sm text-destructive">{error}</p>
        ) : null}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Registered users</CardTitle>
          <CardDescription>
            {query
              ? `${users.length} match${users.length === 1 ? "" : "es"} for “${q}”.`
              : `${users.length} registered account${users.length === 1 ? "" : "s"}.`}
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <AdminUsersTable users={users} />
        </CardContent>
      </Card>
    </main>
  );
}
