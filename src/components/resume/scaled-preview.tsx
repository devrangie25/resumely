import { ResumePreview } from "@/components/resume/resume-preview";
import { PAGE_HEIGHT_MM, PAGE_WIDTH_MM } from "@/lib/resume/layout";
import type { ResumeContent, TemplateId } from "@/lib/resume/schema";

export function ScaledPreview({
  content,
  templateId,
  scale = 0.5,
}: {
  content: ResumeContent;
  templateId: TemplateId;
  scale?: number;
}) {
  return (
    <div
      className="overflow-hidden shadow-lg ring-1 ring-border"
      style={{
        width: `calc(${PAGE_WIDTH_MM}mm * ${scale})`,
        height: `calc(${PAGE_HEIGHT_MM}mm * ${scale})`,
      }}
    >
      <div
        className="origin-top-left"
        style={{ transform: `scale(${scale})` }}
      >
        <ResumePreview content={content} templateId={templateId} chrome={false} />
      </div>
    </div>
  );
}
