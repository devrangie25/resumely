"use client";

import { Loader2Icon } from "lucide-react";
import { useState } from "react";

import { GitHubIcon, GoogleIcon } from "@/components/auth/provider-icons";
import { Button } from "@/components/ui/button";
import { getSafeRedirectPath } from "@/lib/auth/safe-redirect";
import { createClient } from "@/lib/supabase/client";
import { cn } from "cn";

const providers = [
  { id: "google" as const, label: "Continue with Google", short: "Google", Icon: GoogleIcon },
  { id: "github" as const, label: "Continue with GitHub", short: "GitHub", Icon: GitHubIcon },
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
  const [pending, setPending] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onProviderClick(provider: OAuthProviderId) {
    if (pending) {
      return;
    }

    setError(null);
    setPending(provider);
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
      setPending(null);
    }
  }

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
          const isLoading = pending === provider.id;
          return (
            <Button
              key={provider.id}
              type="button"
              variant="outline"
              className="h-11 w-full rounded-xl border-border/80 bg-background transition-[transform,box-shadow,border-color] hover:border-primary/30 hover:shadow-sm motion-safe:hover:-translate-y-px"
              disabled={pending !== null}
              aria-busy={isLoading}
              aria-label={provider.label}
              onClick={() => onProviderClick(provider.id)}
            >
              {isLoading ? (
                <Loader2Icon className="size-4 shrink-0 animate-spin" aria-hidden />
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