"use client";

import { SocialButtons } from "@/components/auth/social-buttons";
import { Badge } from "@/components/ui/badge";

const PROVIDER_LABELS: Record<string, string> = {
  email: "Email and password",
  google: "Google",
  github: "GitHub",
};

type ConnectedAccountsProps = {
  identityProviders: string[];
};

export function ConnectedAccounts({
  identityProviders,
}: ConnectedAccountsProps) {
  const linked = new Set(identityProviders);
  const oauthProviders = ["google", "github"] as const;
  const unlinked = oauthProviders.filter((p) => !linked.has(p));
  const canLinkMore = unlinked.length > 0;

  return (
    <div className="grid gap-4">
      <ul className="flex flex-wrap gap-2" aria-label="Connected sign-in methods">
        {identityProviders.length === 0 ? (
          <li className="text-sm text-muted-foreground">No providers linked.</li>
        ) : (
          identityProviders.map((provider) => (
            <li key={provider}>
              <Badge variant="secondary">
                {PROVIDER_LABELS[provider] ?? provider}
              </Badge>
            </li>
          ))
        )}
      </ul>
      {canLinkMore ? (
        <div className="grid gap-2">
          <p className="text-sm text-muted-foreground">
            Link another provider to this account. We never merge separate accounts
            automatically by email — each provider must be connected while signed in.
          </p>
          <SocialButtons
            mode="link"
            layout="stack"
            nextPath="/profile"
            excludeProviders={oauthProviders.filter((p) => linked.has(p))}
          />
        </div>
      ) : null}
    </div>
  );
}