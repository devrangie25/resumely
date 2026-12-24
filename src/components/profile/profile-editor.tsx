"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { toast } from "sonner";

import { Field, ResumeContentSections } from "@/components/editor/resume-content-sections";
import { useProfileSectionNavigation } from "@/components/profile/use-profile-section-navigation";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  isProfileContentDirty,
  profileFormValuesFromContent,
  profileToEditorContent,
} from "@/lib/profile/content";
import type { ProfileRow } from "@/lib/profile/defaults";
import { updateProfile } from "@/lib/profile/actions";
import type { ResumeContent } from "@/lib/resume/schema";
import { cn } from "cn";

export function ProfileEditor({
  profile,
  authEmail,
}: {
  profile: ProfileRow | null;
  authEmail: string;
}) {
  const router = useRouter();
  const initialContent = useMemo(
    () => profileToEditorContent(profile, authEmail),
    [profile, authEmail],
  );
  const [content, setContent] = useState<ResumeContent>(initialContent);
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const dirty = isProfileContentDirty(initialContent, content);
  const { accordionOpen, setAccordionOpen } = useProfileSectionNavigation();

  function updatePersonal<K extends keyof ResumeContent["personal"]>(
    key: K,
    value: ResumeContent["personal"][K],
  ) {
    setContent((current) => ({
      ...current,
      personal: { ...current.personal, [key]: value },
    }));
  }

  async function onSubmit() {
    setFormError(null);
    setPending(true);

    const values = profileFormValuesFromContent(content);
    const result = await updateProfile(values);
    setPending(false);

    if (result.error) {
      setFormError(result.error);
      toast.error(result.error);
      return;
    }

    toast.success("Profile saved");
    router.refresh();
  }

  return (
    <div
      className={cn(
        "relative grid min-w-0 gap-6",
        dirty &&
          "pb-[calc(4.75rem+env(safe-area-inset-bottom,0px))] sm:pb-0",
      )}
    >
      <ResumeContentSections
        content={content}
        setContent={setContent}
        showVisibility={false}
        defaultOpen={["personal", "summary", "experience", "education"]}
        accordionOpen={accordionOpen}
        onAccordionOpenChange={setAccordionOpen}
        sectionAnchorPrefix="profile"
        prepend={
          <AccordionItem
            value="personal"
            id="profile-section-personal"
            className="scroll-mt-24"
          >
            <AccordionTrigger>Personal information</AccordionTrigger>
            <AccordionContent>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="grid gap-1.5 sm:col-span-2">
                  <Label htmlFor="fullName">Full name</Label>
                  <Input
                    id="fullName"
                    autoComplete="name"
                    required
                    value={content.personal.fullName}
                    onChange={(event) =>
                      updatePersonal("fullName", event.target.value)
                    }
                  />
                </div>
                <div className="grid gap-1.5 sm:col-span-2">
                  <Label htmlFor="headline">Job title or headline</Label>
                  <Input
                    id="headline"
                    placeholder="e.g. Senior Software Engineer"
                    value={content.personal.headline}
                    onChange={(event) =>
                      updatePersonal("headline", event.target.value)
                    }
                  />
                </div>
                <div className="grid gap-1.5 sm:col-span-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={content.personal.email}
                    onChange={(event) =>
                      updatePersonal("email", event.target.value)
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Contact email for your resumes. This can differ from your
                    sign-in email.
                  </p>
                </div>
                <Field label="Phone">
                  <Input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={content.personal.phone}
                    onChange={(event) =>
                      updatePersonal("phone", event.target.value)
                    }
                  />
                </Field>
                <Field label="Location">
                  <Input
                    id="location"
                    placeholder="e.g. San Francisco, CA"
                    autoComplete="address-level2"
                    value={content.personal.location}
                    onChange={(event) =>
                      updatePersonal("location", event.target.value)
                    }
                  />
                </Field>
                <Field label="Website">
                  <Input
                    id="website"
                    type="url"
                    placeholder="https://"
                    autoComplete="url"
                    value={content.personal.website}
                    onChange={(event) =>
                      updatePersonal("website", event.target.value)
                    }
                  />
                </Field>
                <Field label="LinkedIn">
                  <Input
                    id="linkedin"
                    placeholder="https://linkedin.com/in/..."
                    value={content.personal.linkedin}
                    onChange={(event) =>
                      updatePersonal("linkedin", event.target.value)
                    }
                  />
                </Field>
                <Field label="GitHub">
                  <Input
                    id="github"
                    placeholder="https://github.com/..."
                    value={content.personal.github}
                    onChange={(event) =>
                      updatePersonal("github", event.target.value)
                    }
                  />
                </Field>
              </div>
            </AccordionContent>
          </AccordionItem>
        }
      />

      {formError ? (
        <p className="text-sm text-destructive">{formError}</p>
      ) : null}

      {dirty ? (
        <div
          className={cn(
            "z-20 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80",
            "fixed inset-x-0 bottom-0 px-4 pt-3 shadow-[0_-4px_16px_-4px_rgba(0,0,0,0.08)]",
            "pb-[max(0.75rem,env(safe-area-inset-bottom))]",
            "sm:sticky sm:inset-x-auto sm:shadow-none sm:-mx-6 sm:px-6 sm:py-4",
          )}
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-center text-sm text-muted-foreground sm:text-left">
              Unsaved changes
            </p>
            <Button
              type="button"
              className="w-full sm:w-auto"
              onClick={onSubmit}
              disabled={pending}
            >
              {pending ? "Saving..." : "Save profile"}
            </Button>
          </div>
        </div>
      ) : (
        <div className="sm:pt-2">
          <Button
            type="button"
            className="w-full sm:w-auto"
            onClick={onSubmit}
            disabled={pending}
          >
            {pending ? "Saving..." : "Save profile"}
          </Button>
        </div>
      )}
    </div>
  );
}