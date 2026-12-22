import { InfoIcon } from "lucide-react";

export function GuestRetentionNotice() {
  return (
    <p className="flex items-start gap-2 text-xs text-muted-foreground">
      <InfoIcon className="mt-0.5 size-3.5 shrink-0 opacity-70" aria-hidden />
      <span>
        Guest resumes are saved on this device and removed after 30 days without
        activity. Create an account for cloud backup.
      </span>
    </p>
  );
}