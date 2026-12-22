"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

import { AccentColorPanel } from "@/components/editor/accent-color-panel";
import {
  Field,
  ResumeContentSections,
} from "@/components/editor/resume-content-sections";
import { TemplateCarousel } from "@/components/editor/template-carousel";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  FAMILY_LABELS,
  TEMPLATE_FAMILIES,
  getTemplateFamily,
  getTemplateVariant,
  type ResumeContent,
  type SectionId,
  type TemplateFamily,
  type TemplateId,
} from "@/lib/resume/schema";
import { PagedPreview } from "@/components/resume/paged-preview";

export type DraftSaveStatus = "idle" | "saving" | "saved" | "error";

export type ResumeDraftEditorProps = {
  title: string;
  setTitle: (value: string) => void;
  templateId: TemplateId;
  setTemplateId: (value: TemplateId) => void;
  content: ResumeContent;
  setContent: React.Dispatch<React.SetStateAction<ResumeContent>>;
  previewContent?: ResumeContent;
  saveStatus: DraftSaveStatus;
  saveError: string | null;
  idleStatusLabel?: string;
  previewHref: string;
  promotionSlot?: ReactNode;
  toolbarActions: ReactNode;
  photoSlot?: (options: { showModernPhoto: boolean }) => ReactNode;
};

export function ResumeDraftEditor({
  title,
  setTitle,
  templateId,
  setTemplateId,
  content,
  setContent,
  previewContent,
  saveStatus,
  saveError,
  idleStatusLabel = "All changes save automatically",
  previewHref,
  promotionSlot,
  toolbarActions,
  photoSlot,
}: ResumeDraftEditorProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [browsingFamily, setBrowsingFamily] = useState<TemplateFamily | null>(
    null,
  );
  const family = getTemplateFamily(templateId);
  const variant = getTemplateVariant(templateId);
  const renderedPreviewContent = previewContent ?? content;

  function updatePersonal<K extends keyof ResumeContent["personal"]>(
    key: K,
    value: ResumeContent["personal"][K],
  ) {
    setContent((current) => ({
      ...current,
      personal: { ...current.personal, [key]: value },
    }));
  }

  function toggleSection(section: SectionId, visible: boolean) {
    setContent((current) => ({
      ...current,
      sectionVisibility: { ...current.sectionVisibility, [section]: visible },
    }));
  }

  function selectFamily(nextFamily: TemplateFamily) {
    setBrowsingFamily(nextFamily);
  }

  function selectVariant(nextTemplateId: TemplateId) {
    setTemplateId(nextTemplateId);
    setBrowsingFamily(null);
  }

  const statusLabel =
    saveStatus === "saving"
      ? "Saving..."
      : saveStatus === "saved"
        ? "Saved"
        : saveStatus === "error"
          ? saveError ?? "Save failed"
          : idleStatusLabel;

  const preview = browsingFamily ? (
    <TemplateCarousel
      family={browsingFamily}
      content={renderedPreviewContent}
      onSelect={selectVariant}
    />
  ) : (
    <div className="grid justify-items-center gap-3">
      <PagedPreview
        content={renderedPreviewContent}
        templateId={templateId}
        fitToWidth
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setBrowsingFamily(family)}
      >
        Browse {FAMILY_LABELS[family]} designs
      </Button>
    </div>
  );
  const mobilePreview = browsingFamily ? (
    <TemplateCarousel
      family={browsingFamily}
      content={renderedPreviewContent}
      onSelect={selectVariant}
    />
  ) : (
    <PagedPreview
      content={renderedPreviewContent}
      templateId={templateId}
      fitToWidth
      showPageLabel
    />
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)]">
      <div className="space-y-5">
        {promotionSlot}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {statusLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            <Sheet open={previewOpen} onOpenChange={setPreviewOpen}>
              <Button
                variant="outline"
                className="lg:hidden"
                onClick={() => setPreviewOpen(true)}
              >
                Preview
              </Button>
              <SheetContent
                side="bottom"
                className="h-[92vh] max-h-[92vh] gap-0 overflow-hidden p-0"
              >
                <SheetHeader className="border-b">
                  <SheetTitle>Resume preview</SheetTitle>
                </SheetHeader>
                <div className="min-h-0 flex-1 space-y-4 overflow-auto px-3 py-4">
                  <AccentColorPanel
                    value={content.theme?.primary ?? ""}
                    templateId={templateId}
                    onChange={(primary) =>
                      setContent((current) => ({
                        ...current,
                        theme: { primary },
                      }))
                    }
                  />
                  {mobilePreview}
                </div>
              </SheetContent>
            </Sheet>
            <Link
              href={previewHref}
              className={buttonVariants({ variant: "outline" })}
            >
              Full preview
            </Link>
            {toolbarActions}
          </div>
        </div>

        <div className="grid items-start gap-x-3 gap-y-3 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <Label htmlFor="resume-title">Resume title</Label>
            <Input
              id="resume-title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="resume-template">Template</Label>
            <Select
              value={browsingFamily ?? family}
              onValueChange={(value) => {
                if (
                  value &&
                  TEMPLATE_FAMILIES.includes(value as TemplateFamily)
                ) {
                  selectFamily(value as TemplateFamily);
                }
              }}
            >
              <SelectTrigger id="resume-template" className="h-8 w-full min-w-0">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TEMPLATE_FAMILIES.map((id) => (
                  <SelectItem key={id} value={id}>
                    {FAMILY_LABELS[id]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:col-span-2">
            {!browsingFamily ? (
              <>
                <p className="text-xs text-muted-foreground">
                  Using {variant.label}.
                </p>
                <Button
                  type="button"
                  variant="link"
                  size="xs"
                  className="h-auto px-0"
                  onClick={() => setBrowsingFamily(family)}
                >
                  Browse designs
                </Button>
              </>
            ) : (
              <p className="text-xs text-muted-foreground">
                Slide through the designs, then choose one to lock it in.
              </p>
            )}
          </div>
        </div>

        <ResumeContentSections
          content={content}
          setContent={setContent}
          onToggleSection={toggleSection}
          defaultOpen={["personal", "summary", "experience"]}
          prepend={
            <AccordionItem value="personal">
              <AccordionTrigger>Personal information</AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-3 sm:grid-cols-2">
                  {photoSlot?.({
                    showModernPhoto:
                      family === "modern" || browsingFamily === "modern",
                  })}
                  <Field label="Full name">
                    <Input
                      value={content.personal.fullName}
                      onChange={(event) =>
                        updatePersonal("fullName", event.target.value)
                      }
                    />
                  </Field>
                  <Field label="Headline">
                    <Input
                      value={content.personal.headline}
                      onChange={(event) =>
                        updatePersonal("headline", event.target.value)
                      }
                    />
                  </Field>
                  <Field label="Email">
                    <Input
                      type="email"
                      value={content.personal.email}
                      onChange={(event) =>
                        updatePersonal("email", event.target.value)
                      }
                    />
                  </Field>
                  <Field label="Phone">
                    <Input
                      value={content.personal.phone}
                      onChange={(event) =>
                        updatePersonal("phone", event.target.value)
                      }
                    />
                  </Field>
                  <Field label="Location">
                    <Input
                      value={content.personal.location}
                      onChange={(event) =>
                        updatePersonal("location", event.target.value)
                      }
                    />
                  </Field>
                  <Field label="Website">
                    <Input
                      value={content.personal.website}
                      onChange={(event) =>
                        updatePersonal("website", event.target.value)
                      }
                    />
                  </Field>
                  <Field label="LinkedIn">
                    <Input
                      value={content.personal.linkedin}
                      onChange={(event) =>
                        updatePersonal("linkedin", event.target.value)
                      }
                    />
                  </Field>
                  <Field label="GitHub">
                    <Input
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
      </div>

      <div className="hidden space-y-4 overflow-auto rounded-xl bg-muted p-4 lg:sticky lg:top-4 lg:block lg:max-h-[calc(100vh-2rem)] lg:self-start xl:p-6">
        <AccentColorPanel
          value={content.theme?.primary ?? ""}
          templateId={templateId}
          onChange={(primary) =>
            setContent((current) => ({
              ...current,
              theme: { primary },
            }))
          }
        />
        {preview}
      </div>
    </div>
  );
}