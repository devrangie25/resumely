"use client";

import { Loader2Icon, MailIcon } from "lucide-react";

import { useOAuthProviderAction } from "@/components/auth/use-oauth-provider-action";
import { GitHubIcon, GoogleIcon } from "@/components/auth/provider-icons";
import type { OAuthProviderId } from "@/components/auth/social-buttons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

const OAUTH_IDS = ["google", "github"] as const satisfies readonly OAuthProviderId[];

const PROVIDER_ROWS = [
  {
    id: "email" as const,
    label: "Email and password",
    Icon: MailIcon,
    oauthId: null,
  },
  {
    id: "google" as const,
    label: "Google",
    Icon: GoogleIcon,
    oauthId: "google" as const,
  },
  {
    id: "github" as const,
    label: "GitHub",
    Icon: GitHubIcon,
    oauthId: "github" as const,
  },
];

type ConnectedAccountsProps = {
  identityProviders: string[];
};

export function ConnectedAccounts({
  identityProviders,
}: ConnectedAccountsProps) {
  const linked = new Set(identityProviders);
  const { pendingProvider, error, runProviderAction, isBusy } =
    useOAuthProviderAction({ mode: "link", nextPath: "/profile?tab=account" });

  const hasUnlinkedOAuth = OAUTH_IDS.some((id) => !linked.has(id));

  return (
    <div className="grid gap-3">
      <p className="text-sm text-muted-foreground">
        Providers connected to this account. Link Google or GitHub while signed
        in — we never merge accounts by email alone.
      </p>

      <ul className="grid gap-2" aria-label="Connected sign-in methods">
        {PROVIDER_ROWS.map(({ id, label, Icon, oauthId }) => {
          const isConnected = linked.has(id);
          const isOAuth = oauthId !== null;
          const isLinking = oauthId !== null && pendingProvider === oauthId;

          return (
            <li
              key={id}
              className={cn(
                "flex items-center justify-between gap-3 rounded-lg border p-3",
                isConnected &&
                  "border-primary/20 bg-primary-50/50 dark:bg-primary-900/10",
              )}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-muted">
                  <Icon className="size-4 shrink-0" aria-hidden />
                </span>
                <span className="min-w-0 text-sm font-medium">{label}</span>
              </div>

              {isOAuth && !isConnected ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="shrink-0"
                  disabled={isBusy}
                  aria-busy={isLinking}
                  aria-label={`Link ${label}`}
                  onClick={() => runProviderAction(oauthId)}
                >
                  {isLinking ? (
                    <Loader2Icon
                      className="size-4 animate-spin"
                      aria-hidden
                    />
                  ) : (
                    "Link"
                  )}
                </Button>
              ) : (
                <Badge
                  variant={isConnected ? "default" : "secondary"}
                  className="shrink-0"
                >
                  {isConnected ? "Connected" : "Not linked"}
                </Badge>
              )}
            </li>
          );
        })}
      </ul>

      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}

      {!hasUnlinkedOAuth ? (
        <p className="text-xs text-muted-foreground">
          All available sign-in methods are connected.
        </p>
      ) : null}
    </div>
  );
}