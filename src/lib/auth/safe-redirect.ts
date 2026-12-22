const DEFAULT_REDIRECT = "/dashboard";

const AUTH_FORM_PREFIXES = ["/login", "/register"] as const;

function isAuthFormPath(pathname: string): boolean {
  const lower = pathname.toLowerCase();
  return AUTH_FORM_PREFIXES.some(
    (prefix) => lower === prefix || lower.startsWith(`${prefix}/`),
  );
}

/**
 * Restricts post-auth redirects to same-origin relative paths (open-redirect safe).
 */
export function getSafeRedirectPath(
  next: string | null | undefined,
  fallback: string = DEFAULT_REDIRECT,
): string {
  if (!next || next.trim() === "") {
    return fallback;
  }

  let trimmed = next.trim();

  try {
    trimmed = decodeURIComponent(trimmed);
  } catch {
    // keep trimmed
  }

  if (!trimmed.startsWith("/") || trimmed.startsWith("//")) {
    return fallback;
  }

  if (trimmed.includes("://")) {
    return fallback;
  }

  if (trimmed.includes("\\")) {
    return fallback;
  }

  const pathOnly = trimmed.split(/[?#]/)[0] ?? trimmed;

  if (isAuthFormPath(pathOnly)) {
    return fallback;
  }

  return trimmed;
}

export function appendQueryFlag(
  path: string,
  key: string,
  value: string,
): string {
  const [base, hash = ""] = path.split("#");
  const [pathname, search = ""] = base.split("?");
  const params = new URLSearchParams(search);
  params.set(key, value);
  const query = params.toString();
  return `${pathname}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
}