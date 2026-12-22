export const APP_ENVS = ["local", "staging", "prod"] as const;

export type AppEnv = (typeof APP_ENVS)[number];

function parseAppEnv(raw: string | undefined): AppEnv | null {
  const trimmed = raw?.trim();
  if (!trimmed) {
    return null;
  }
  if ((APP_ENVS as readonly string[]).includes(trimmed)) {
    return trimmed as AppEnv;
  }
  return null;
}

let warnedMissingAppEnv = false;

/** Which deployment tier this process is running (server-only; set `APP_ENV` in each environment). */
export function getAppEnv(): AppEnv {
  const parsed = parseAppEnv(process.env.APP_ENV);
  if (parsed) {
    return parsed;
  }

  if (process.env.NODE_ENV === "development") {
    return "local";
  }

  if (
    process.env.NODE_ENV !== "test" &&
    !warnedMissingAppEnv
  ) {
    warnedMissingAppEnv = true;
    console.warn(
      "[resumely] APP_ENV is not set or invalid; defaulting to \"prod\". Set APP_ENV to local, staging, or prod.",
    );
  }

  return "prod";
}