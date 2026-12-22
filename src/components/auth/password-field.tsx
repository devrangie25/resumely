"use client";

import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useId, useState } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

import { PasswordStrengthMeter } from "@/components/auth/password-strength-meter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "cn";

type PasswordFieldProps = {
  id: string;
  label: string;
  autoComplete: string;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  showStrength?: boolean;
  strengthValue?: string;
  labelAction?: React.ReactNode;
  className?: string;
};

export function PasswordField({
  id,
  label,
  autoComplete,
  registration,
  error,
  showStrength,
  strengthValue,
  labelAction,
  className,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const errorId = useId();
  const strengthId = useId();

  const showMeter =
    showStrength && strengthValue !== undefined && strengthValue.length > 0;

  const describedBy =
    [showMeter ? strengthId : null, error ? errorId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className={cn("grid gap-1.5", className)}>
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={id}>{label}</Label>
        {labelAction}
      </div>
      <div className="relative">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="h-11 rounded-xl bg-muted/60 px-3.5 pr-11 transition-[box-shadow,border-color,background-color] focus-visible:bg-background"
          {...registration}
        />
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
        >
          {visible ? (
            <EyeOffIcon className="size-4" aria-hidden />
          ) : (
            <EyeIcon className="size-4" aria-hidden />
          )}
        </Button>
      </div>
      {showMeter ? (
        <PasswordStrengthMeter id={strengthId} password={strengthValue} />
      ) : null}
      {error ? (
        <p id={errorId} className="text-sm text-destructive" role="alert">
          {error.message}
        </p>
      ) : null}
    </div>
  );
}