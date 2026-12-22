"use client";

import { getPasswordStrength } from "@/lib/auth/password-strength";
import { cn } from "cn";

const BAR_COLORS = [
  "bg-destructive",
  "bg-warning",
  "bg-warning",
  "bg-success",
  "bg-success",
] as const;

type PasswordStrengthMeterProps = {
  password: string;
  id: string;
};

export function PasswordStrengthMeter({ password, id }: PasswordStrengthMeterProps) {
  const { score, label } = getPasswordStrength(password);
  if (!password) {
    return null;
  }

  return (
    <div id={id} className="grid gap-1.5">
      <div
        className="flex gap-1"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={4}
        aria-valuenow={score}
        aria-label={`Password strength: ${label}`}
      >
        {Array.from({ length: 4 }, (_, index) => (
          <span
            key={index}
            className={cn(
              "h-1 flex-1 rounded-full bg-muted transition-colors duration-300",
              index < score ? BAR_COLORS[score] : undefined,
            )}
          />
        ))}
      </div>
      <p className="text-xs text-muted-foreground" aria-live="polite">
        Password strength: <span className="font-medium text-foreground">{label}</span>
      </p>
    </div>
  );
}