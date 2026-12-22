export const adminPrimaryNav = [
  { href: "/admin", label: "Dashboard", match: "exact" },
  { href: "/admin/users", label: "Users", match: "prefix" },
  { href: "/admin#resumes", label: "Resumes", match: "hash" },
  { href: "/admin#downloads", label: "Downloads", match: "hash" },
  { href: "/admin#emails", label: "Emails", match: "hash" },
  { href: "/admin#activity", label: "Activity Logs", match: "hash" },
] as const;

export const adminSettingsNav = [
  { label: "Admin Accounts" },
  { label: "System Settings" },
] as const;

export function isAdminNavActive(pathname: string, href: string, match: string) {
  if (match === "exact") {
    return pathname === href;
  }
  if (match === "prefix") {
    return pathname === href || pathname.startsWith(`${href}/`);
  }
  return false;
}
