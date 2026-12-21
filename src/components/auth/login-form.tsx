"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { TerminalIcon } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";

import { PasswordField } from "@/components/auth/password-field";
import { SocialButtons } from "@/components/auth/social-buttons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { DEV_LOGIN_EMAIL, DEV_LOGIN_PASSWORD, isDevLoginEnabled } from "@/lib/auth/constants";
import { loginMessageForOAuthReason } from "@/lib/auth/oauth-login-error";
import { getSafeRedirectPath } from "@/lib/auth/safe-redirect";
import { loginSchema } from "@/lib/auth/schemas";
import { createClient } from "@/lib/supabase/client";

type LoginValues = z.infer<typeof loginSchema>;

const authFieldClass =
  "h-11 rounded-xl bg-muted/60 px-3.5 transition-[box-shadow,border-color,background-color] focus-visible:bg-background";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = getSafeRedirectPath(searchParams.get("next"));
  const authError = searchParams.get("error");
  const authReason = searchParams.get("reason");
  const [formError, setFormError] = useState<string | null>(() => {
    if (authError === "auth") {
      return loginMessageForOAuthReason(authReason);
    }
    return null;
  });
  const [devPending, setDevPending] = useState(false);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  async function onSubmit(values: LoginValues) {
    setFormError(null);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword(values);

    if (error) {
      setFormError(error.message);
      return;
    }

    router.push(nextPath);
    router.refresh();
  }

  async function onDevLogin() {
    setFormError(null);
    setDevPending(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: DEV_LOGIN_EMAIL,
      password: DEV_LOGIN_PASSWORD,
    });
    setDevPending(false);

    if (error) {
      setFormError(error.message);
      return;
    }

    router.push(nextPath);
    router.refresh();
  }

  return (
    <div className="grid gap-6">
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={form.formState.errors.email ? true : undefined}
            className={authFieldClass}
            {...form.register("email")}
          />
          {form.formState.errors.email ? (
            <p className="text-sm text-destructive" role="alert">
              {form.formState.errors.email.message}
            </p>
          ) : null}
        </div>
        <PasswordField
          id="password"
          label="Password"
          autoComplete="current-password"
          registration={form.register("password")}
          error={form.formState.errors.password}
          labelAction={
            <Link
              href="/forgot-password"
              className="text-xs font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
            >
              Forgot password?
            </Link>
          }
        />
        {formError ? (
          <p className="text-sm text-destructive" role="alert">
            {formError}
          </p>
        ) : null}
        <Button
          type="submit"
          className="h-11 w-full rounded-xl text-base font-medium transition-transform motion-safe:hover:-translate-y-px"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      {isDevLoginEnabled ? (
        <Button
          type="button"
          variant="secondary"
          className="h-11 w-full rounded-xl"
          onClick={onDevLogin}
          disabled={devPending || form.formState.isSubmitting}
        >
          {devPending ? null : <TerminalIcon className="size-4" />}
          {devPending ? "Signing in…" : "Continue as Dev"}
        </Button>
      ) : null}

      <div className="flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs text-muted-foreground">or continue with</span>
        <Separator className="flex-1" />
      </div>

      <SocialButtons nextPath={nextPath} />
    </div>
  );
}