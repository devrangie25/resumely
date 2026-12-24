"use client";

import { Loader2Icon } from "lucide-react";

import { useOAuthProviderAction } from "@/components/auth/use-oauth-provider-action";
import { GitHubIcon, GoogleIcon } from "@/components/auth/provider-icons";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

const providers = [
  {
    id: "google" as const,
    label: "Continue with Google",
    short: "Google",
    Icon: GoogleIcon,
  },
  {
    id: "github" as const,
    label: "Continue with GitHub",
    short: "GitHub",
    Icon: GitHubIcon,
  },
];

export type OAuthProviderId = (typeof providers)[number]["id"];

type SocialButtonsProps = {
  nextPath?: string;
  mode?: "signIn" | "link";
  excludeProviders?: readonly OAuthProviderId[];
  layout?: "stack" | "grid";
};

export function SocialButtons({
  nextPath = "/dashboard",
  mode = "signIn",
  excludeProviders = [],
  layout = "grid",
}: SocialButtonsProps) {
  const excluded = new Set(excludeProviders);
  const visibleProviders = providers.filter((p) => !excluded.has(p.id));
  const { pendingProvider, error, runProviderAction, isBusy } =
    useOAuthProviderAction({ mode, nextPath });

  if (visibleProviders.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-2">
      <div
        className={cn(
          layout === "grid"
            ? "grid grid-cols-1 gap-2 min-[400px]:grid-cols-2"
            : "grid gap-2",
        )}
      >
        {visibleProviders.map((provider) => {
          const Icon = provider.Icon;
          const isLoading = pendingProvider === provider.id;
          return (
            <Button
              key={provider.id}
              type="button"
              variant="outline"
              className="h-11 w-full rounded-xl border-border/80 bg-background transition-[transform,box-shadow,border-color] hover:border-primary/30 hover:shadow-sm motion-safe:hover:-translate-y-px"
              disabled={isBusy}
              aria-busy={isLoading}
              aria-label={provider.label}
              onClick={() => runProviderAction(provider.id)}
            >
              {isLoading ? (
                <Loader2Icon
                  className="size-4 shrink-0 animate-spin"
                  aria-hidden
                />
              ) : (
                <Icon className="size-4 shrink-0" />
              )}
              <span className="truncate">
                {isLoading ? "Redirecting…" : provider.short}
              </span>
            </Button>
          );
        })}
      </div>
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export { providers as OAUTH_PROVIDER_OPTIONS };