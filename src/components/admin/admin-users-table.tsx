import { format, parseISO } from "date-fns";

import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { AdminUserRow } from "@/lib/analytics/stats";

export function AdminUsersTable({ users }: { users: AdminUserRow[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead className="text-right">Resumes</TableHead>
          <TableHead className="text-right">Downloads</TableHead>
          <TableHead className="text-right">Emails</TableHead>
          <TableHead className="text-right">Duplicated</TableHead>
          <TableHead className="text-right">Deleted</TableHead>
          <TableHead>Joined</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.length ? (
          users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <div className="grid">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium">
                      {user.full_name || "Unnamed"}
                    </span>
                    {user.is_superadmin ? (
                      <Badge
                        variant="outline"
                        className="border-primary/35 bg-primary-50 text-primary-800 dark:bg-primary/10 dark:text-primary-300"
                      >
                        Superadmin
                      </Badge>
                    ) : null}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {user.email}
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-right tabular-nums text-resumes">
                {user.resume_count}
              </TableCell>
              <TableCell className="text-right tabular-nums text-downloads">
                {user.download_count}
              </TableCell>
              <TableCell className="text-right tabular-nums text-emails">
                {user.email_send_count}
              </TableCell>
              <TableCell className="text-right tabular-nums text-duplicated">
                {user.duplicated_count}
              </TableCell>
              <TableCell className="text-right tabular-nums text-deleted">
                {user.deleted_count}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {user.created_at
                  ? format(parseISO(user.created_at), "MMM d, yyyy")
                  : "—"}
              </TableCell>
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell
              colSpan={7}
              className="py-8 text-center text-muted-foreground"
            >
              No registered users yet.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
