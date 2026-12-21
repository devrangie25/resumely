"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import type { z } from "zod";

import { PasswordField } from "@/components/auth/password-field";
import { SocialButtons } from "@/components/auth/social-buttons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { getSafeRedirectPath } from "@/lib/auth/safe-redirect";
import { registerSchema } from "@/lib/auth/schemas";
import { createClient } from "@/lib/supabase/client";

type RegisterValues = z.infer<typeof registerSchema>;

const authFieldClass =
  "h-11 rounded-xl bg-muted/60 px-3.5 transition-[box-shadow,border-color,background-color] focus-visible:bg-background";

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = getSafeRedirectPath(searchParams.get("next"));
  const [formError, setFormError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const form = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", password: "", confirmPassword: "" },
    mode: "onTouched",
  });

  const passwordValue = useWatch({ control: form.control, name: "password", defaultValue: "" });

  async function onSubmit(values: RegisterValues) {
    setFormError(null);
    setInfo(null);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: { full_name: values.fullName },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
      },
    });

    if (error) {
      setFormError(error.message);
      return;
    }

    if (!data.session) {
      setInfo("Check your email to confirm your account, then sign in.");
      return;
    }

    router.push(nextPath);
    router.refresh();
  }

  return (
    <div className="grid gap-6">
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <div className="grid gap-1.5">
          <Label htmlFor="fullName">Full name</Label>
          <Input
            id="fullName"
            autoComplete="name"
            aria-invalid={form.formState.errors.fullName ? true : undefined}
            className={authFieldClass}
            {...form.register("fullName")}
          />
          {form.formState.errors.fullName ? (
            <p className="text-sm text-destructive" role="alert">
              {form.formState.errors.fullName.message}
            </p>
          ) : null}
        </div>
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
          autoComplete="new-password"
          registration={form.register("password")}
          error={form.formState.errors.password}
          showStrength
          strengthValue={passwordValue}
        />
        <PasswordField
          id="confirmPassword"
          label="Confirm password"
          autoComplete="new-password"
          registration={form.register("confirmPassword")}
          error={form.formState.errors.confirmPassword}
        />
        {formError ? (
          <p className="text-sm text-destructive" role="alert">
            {formError}
          </p>
        ) : null}
        {info ? (
          <p className="rounded-xl border border-border/80 bg-muted/40 px-3 py-2 text-sm text-muted-foreground" role="status">
            {info}
          </p>
        ) : null}
        <Button
          type="submit"
          className="h-11 w-full rounded-xl text-base font-medium transition-transform motion-safe:hover:-translate-y-px"
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "Creating account…" : "Create account"}
        </Button>
      </form>

      <div className="flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-xs text-muted-foreground">or continue with</span>
        <Separator className="flex-1" />
      </div>

      <SocialButtons nextPath={nextPath} />
    </div>
  );
}