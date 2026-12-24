"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import type { z } from "zod";

import { PasswordField } from "@/components/auth/password-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updatePassword } from "@/lib/profile/actions";
import { changePasswordSchema } from "@/lib/profile/schemas";

type PasswordValues = z.infer<typeof changePasswordSchema>;

export function CredentialsForm({
  email,
  showPasswordForm = true,
}: {
  email: string;
  showPasswordForm?: boolean;
}) {
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm<PasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
    mode: "onTouched",
  });

  const passwordValue = useWatch({
    control: form.control,
    name: "password",
    defaultValue: "",
  });

  async function onSubmit(values: PasswordValues) {
    setFormError(null);
    const result = await updatePassword(values);

    if (result.error) {
      setFormError(result.error);
      toast.error(result.error);
      return;
    }

    form.reset();
    toast.success("Password updated");
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-1.5 rounded-lg bg-muted/50 p-4">
        <Label htmlFor="sign-in-email">Sign-in email</Label>
        <Input
          id="sign-in-email"
          type="email"
          value={email}
          readOnly
          disabled
          className="bg-background"
        />
        <p className="text-xs text-muted-foreground">
          Your sign-in email cannot be changed here.
        </p>
      </div>

      {showPasswordForm ? (
        <form
          className="grid gap-4"
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
        >
          <PasswordField
            id="password"
            label="New password"
            autoComplete="new-password"
            registration={form.register("password")}
            error={form.formState.errors.password}
            showStrength
            strengthValue={passwordValue}
          />
          <PasswordField
            id="confirmPassword"
            label="Confirm new password"
            autoComplete="new-password"
            registration={form.register("confirmPassword")}
            error={form.formState.errors.confirmPassword}
          />
          {formError ? (
            <p className="text-sm text-destructive" role="alert">
              {formError}
            </p>
          ) : null}
          <div>
            <Button
              type="submit"
              variant="outline"
              className="w-full sm:w-auto"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? "Updating..." : "Update password"}
            </Button>
          </div>
        </form>
      ) : null}
    </div>
  );
}