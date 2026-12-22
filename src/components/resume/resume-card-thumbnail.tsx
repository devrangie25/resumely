"use client";

import { useLayoutEffect, useRef, useState } from "react";

import { ScaledPreview } from "@/components/resume/scaled-preview";
import { PAGE_HEIGHT_MM, PAGE_WIDTH_MM } from "@/lib/resume/layout";
import type { ResumeContent, TemplateId } from "@/lib/resume/schema";

function pageLengthPx(mm: number) {
  return (mm / 25.4) * 96;
}

export function ResumeCardThumbnail({
  content,
  templateId,
  className,
}: {
  content: ResumeContent;
  templateId: TemplateId;
  className?: string;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.2);

  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame) {
      return;
    }

    const update = () => {
      const pageWidthPx = pageLengthPx(PAGE_WIDTH_MM);
      const pageHeightPx = pageLengthPx(PAGE_HEIGHT_MM);
      const { width, height } = frame.getBoundingClientRect();
      if (width <= 0 || height <= 0) {
        return;
      }
      const next = Math.min(width / pageWidthPx, height / pageHeightPx) * 0.98;
      setScale(Math.max(0.12, Math.min(next, 0.45)));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      className={className}
      aria-hidden
    >
      <div className="flex h-full w-full items-start justify-center overflow-hidden">
        <ScaledPreview content={content} templateId={templateId} scale={scale} />
      </div>
    </div>
  );
}