"use client";

import { useCallback, useState } from "react";

import type { OAuthProviderId } from "@/components/auth/social-buttons";
import { getSafeRedirectPath } from "@/lib/auth/safe-redirect";
import { createClient } from "@/lib/supabase/client";

type OAuthMode = "signIn" | "link";

export function useOAuthProviderAction({
  mode = "signIn",
  nextPath = "/dashboard",
}: {
  mode?: OAuthMode;
  nextPath?: string;
}) {
  const [pendingProvider, setPendingProvider] = useState<OAuthProviderId | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);

  const runProviderAction = useCallback(
    async (provider: OAuthProviderId) => {
      if (pendingProvider) {
        return;
      }

      setError(null);
      setPendingProvider(provider);
      const supabase = createClient();
      const origin = window.location.origin;
      const safeNext = getSafeRedirectPath(nextPath);
      const callbackUrl = `${origin}/auth/callback?next=${encodeURIComponent(safeNext)}`;

      const result =
        mode === "link"
          ? await supabase.auth.linkIdentity({
              provider,
              options: { redirectTo: callbackUrl },
            })
          : await supabase.auth.signInWithOAuth({
              provider,
              options: { redirectTo: callbackUrl },
            });

      const oauthError = result.error;
      if (oauthError) {
        setError(
          oauthError.message.includes("not enabled")
            ? `${oauthError.message} Enable ${provider} in the Supabase Auth dashboard and add OAuth credentials.`
            : oauthError.message,
        );
        setPendingProvider(null);
      }
    },
    [mode, nextPath, pendingProvider],
  );

  return {
    pendingProvider,
    error,
    setError,
    runProviderAction,
    isBusy: pendingProvider !== null,
  };
}