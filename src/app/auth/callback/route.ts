import { NextResponse } from "next/server";

import { oauthErrorToLoginReason } from "@/lib/auth/oauth-login-error";
import { appendQueryFlag, getSafeRedirectPath } from "@/lib/auth/safe-redirect";
import { syncProfileFromAuth } from "@/lib/auth/sync-profile-from-auth";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const oauthError = searchParams.get("error");
  const code = searchParams.get("code");
  const next = getSafeRedirectPath(searchParams.get("next"));

  if (oauthError) {
    const params = new URLSearchParams({ error: "auth" });
    const reason = oauthErrorToLoginReason(oauthError);
    if (reason) {
      params.set("reason", reason);
    }
    return NextResponse.redirect(`${origin}/login?${params.toString()}`);
  }

  if (!code) {
    return NextResponse.redirect(`${origin}/login?error=auth`);
  }

  const supabase = await createClient();
  const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(
    code,
  );

  if (exchangeError) {
    return NextResponse.redirect(`${origin}/login?error=auth`);
  }

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  let redirectPath = next;

  if (!userError && user) {
    const { error: syncError } = await syncProfileFromAuth(supabase, user);
    if (syncError) {
      console.error("[auth] profile sync failed:", syncError);
      redirectPath = appendQueryFlag(next, "warning", "profile_sync");
    }
  }

  return NextResponse.redirect(`${origin}${redirectPath}`);
}