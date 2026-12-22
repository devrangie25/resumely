import { ScaledPreview } from "@/components/resume/scaled-preview";
import type { TemplateId } from "@/lib/resume/schema";
import { getTemplateDisplayLabel } from "@/lib/resume/schema";
import { sampleResumeContent } from "@/lib/resume/sample";

const PREVIEW_SCALE = 0.34;

type TemplateLandingPreviewProps = {
  templateId: TemplateId;
};

export function TemplateLandingPreview({
  templateId,
}: TemplateLandingPreviewProps) {
  const label = getTemplateDisplayLabel(templateId);
  return (
    <figure className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border bg-card shadow-lg">
      <div className="flex items-start justify-center bg-gradient-to-b from-muted/80 to-muted/30 p-4">
        <ScaledPreview
          content={sampleResumeContent}
          templateId={templateId}
          scale={PREVIEW_SCALE}
          decorative
        />
      </div>
      <figcaption className="border-t px-4 py-3 text-center text-xs text-muted-foreground">
        Sample preview — {label}
      </figcaption>
    </figure>
  );
}