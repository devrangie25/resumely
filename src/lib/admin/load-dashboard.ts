import { isSuperadminEmail } from "@/lib/admin/auth";
import { parseAdminDashboard } from "@/lib/analytics/stats";
import { createClient } from "@/lib/supabase/server";

export async function loadAdminDashboard() {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("admin_dashboard");
  const parsed = parseAdminDashboard(data);

  return {
    error: error?.message ?? null,
    data: {
      ...parsed,
      users: parsed.users.map((user) => ({
        ...user,
        is_superadmin: user.is_superadmin || isSuperadminEmail(user.email),
      })),
    },
  };
}
