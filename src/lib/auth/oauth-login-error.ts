const OAUTH_REASON_MESSAGES: Record<string, string> = {
  access_denied: "Sign-in was cancelled. Try again when you are ready.",
  server_error: "The sign-in provider had a problem. Please try again later.",
  temporarily_unavailable:
    "Sign-in is temporarily unavailable. Please try again later.",
};

export function oauthErrorToLoginReason(error: string): string | null {
  if (error in OAUTH_REASON_MESSAGES) {
    return error;
  }
  return "unknown";
}

export function loginMessageForOAuthReason(
  reason: string | null | undefined,
): string {
  if (reason && reason in OAUTH_REASON_MESSAGES) {
    return OAUTH_REASON_MESSAGES[reason]!;
  }
  return "Sign-in failed. Try again or use email and password.";
}