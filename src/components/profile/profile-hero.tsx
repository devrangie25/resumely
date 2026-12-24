import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ProfileCompletionChecklist } from "@/components/profile/profile-completion-checklist";
import { profilePanelClassName } from "@/components/profile/profile-panel";
import { getInitials } from "@/lib/admin/initials";
import type { ProfileCompletion } from "@/lib/profile/completion";
import type { ResumeContent } from "@/lib/resume/schema";

export function ProfileHero({
  fullName,
  headline,
  authEmail,
  completion,
  navigationContent,
}: {
  fullName: string;
  headline: string;
  authEmail: string;
  completion: ProfileCompletion;
  navigationContent: Pick<ResumeContent, "personal" | "summary">;
}) {
  const trimmedName = fullName.trim();
  const displayName = trimmedName || "Complete your profile";
  const subtitle =
    headline.trim() ||
    "Save your details once and reuse them whenever you create a new resume.";
  const incompleteItems = completion.items.filter((item) => !item.done);

  return (
    <section className={profilePanelClassName}>
      <div className="flex gap-4 sm:gap-5">
        <Avatar size="lg" className="size-12 shrink-0 sm:size-16">
          <AvatarFallback className="bg-primary-100 text-sm font-medium text-primary-700 sm:text-base dark:bg-primary-900/40 dark:text-primary-200">
            {getInitials(trimmedName || null, authEmail)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <h2 className="font-heading text-lg font-semibold tracking-tight sm:text-2xl">
            {displayName}
          </h2>
          <p className="mt-1 text-pretty text-sm text-muted-foreground">
            {subtitle}
          </p>
          {authEmail ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Sign-in email:{" "}
              <span className="break-all font-medium text-foreground">
                {authEmail}
              </span>
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4 sm:mt-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-sm">
          <span className="font-medium">Profile strength</span>
          <span className="tabular-nums text-muted-foreground">
            {completion.percent}%
          </span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuenow={completion.percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Profile completion"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300"
            style={{ width: `${completion.percent}%` }}
          />
        </div>
      </div>

      {incompleteItems.length > 0 ? (
        <ProfileCompletionChecklist
          items={incompleteItems}
          navigationContent={navigationContent}
        />
      ) : (
        <p className="mt-4 text-sm text-muted-foreground">
          Your profile is ready to prefill new resumes.
        </p>
      )}
    </section>
  );
}