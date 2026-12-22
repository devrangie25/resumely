import { type EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";

import { appendQueryFlag, getSafeRedirectPath } from "@/lib/auth/safe-redirect";
import { syncProfileFromAuth } from "@/lib/auth/sync-profile-from-auth";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = getSafeRedirectPath(searchParams.get("next"));

  if (token_hash && type) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });
    if (!error) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      let redirectPath = next;
      if (user) {
        const { error: syncError } = await syncProfileFromAuth(supabase, user);
        if (syncError) {
          console.error("[auth] profile sync failed:", syncError);
          redirectPath = appendQueryFlag(next, "warning", "profile_sync");
        }
      }
      return NextResponse.redirect(`${origin}${redirectPath}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
