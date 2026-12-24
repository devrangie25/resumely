export const ADMIN_ROLE = "admin";

type AppMetadata = {
  role?: string;
};

type AuthClaims = {
  email?: string;
  app_metadata?: AppMetadata;
};

export function getAdminEmails() {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string | null | undefined) {
  const normalizedEmail = email?.trim().toLowerCase();
  return Boolean(normalizedEmail && getAdminEmails().includes(normalizedEmail));
}

export function isAdmin(claims: unknown) {
  if (!claims || typeof claims !== "object") {
    return false;
  }

  const { email, app_metadata } = claims as AuthClaims;
  if (app_metadata?.role === ADMIN_ROLE) {
    return true;
  }

  return isAdminEmail(email);
}