"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";

import { ResumePreview } from "@/components/resume/resume-preview";
import {
  PAGE_HEIGHT_MM,
  PAGE_WIDTH_MM,
  measureA4PagePx,
  pageTranslateY,
  scaledPageCss,
} from "@/lib/resume/layout";
import type { ResumeContent, TemplateId } from "@/lib/resume/schema";

export { PAGE_HEIGHT_MM, PAGE_WIDTH_MM } from "@/lib/resume/layout";

export function PagedPreview({
  content,
  templateId,
  scale = 0.72,
  fitToWidth = false,
  showPageLabel = false,
}: {
  content: ResumeContent;
  templateId: TemplateId;
  scale?: number;
  fitToWidth?: boolean;
  showPageLabel?: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const rulerRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const frameMountsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [fittedScale, setFittedScale] = useState(scale);
  const [pageHeight, setPageHeight] = useState(0);
  const [pageCount, setPageCount] = useState(1);

  const activeScale = fitToWidth ? fittedScale : scale;

  const handlePages = useCallback((pages: number) => {
    setPageCount((current) => (current === pages ? current : pages));
  }, []);

  useLayoutEffect(() => {
    const { height } = measureA4PagePx(rulerRef.current);
    if (height) setPageHeight(height);
  }, [content, templateId]);

  useLayoutEffect(() => {
    if (!fitToWidth) return;
    const frame = frameRef.current;
    if (!frame) return;

    const update = () => {
      const { width } = measureA4PagePx(rulerRef.current);
      if (!width) return;
      setFittedScale(Math.min(1, frame.clientWidth / width));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [fitToWidth, content, templateId]);

  useLayoutEffect(() => {
    const sheet = hostRef.current?.querySelector<HTMLElement>("[data-resume-sheet]");
    if (!sheet || !pageHeight) return;

    const sync = () => {
      frameMountsRef.current.forEach((mount) => {
        if (!mount) return;
        mount.replaceChildren();
        const clone = sheet.cloneNode(true);
        if (clone instanceof HTMLElement) {
          mount.appendChild(clone);
        }
      });
    };

    sync();
    const images = [...sheet.querySelectorAll("img")];
    for (const image of images) {
      if (image.complete) continue;
      image.addEventListener("load", sync, { once: true });
      image.addEventListener("error", sync, { once: true });
    }
  }, [pageCount, pageHeight, content, templateId, activeScale]);

  return (
    <div ref={frameRef} className="relative w-full">
      <div
        aria-hidden
        className="pointer-events-none"
        style={{ position: "fixed", left: -10000, top: 0, visibility: "hidden" }}
      >
        <div
          ref={rulerRef}
          style={{ width: `${PAGE_WIDTH_MM}mm`, height: `${PAGE_HEIGHT_MM}mm` }}
        />
      </div>

      <div
        ref={hostRef}
        aria-hidden
        className="pointer-events-none"
        style={{ position: "fixed", left: -10000, top: 0, visibility: "hidden" }}
      >
        <ResumePreview
          content={content}
          templateId={templateId}
          chrome={false}
          paginate
          pageHeight={pageHeight}
          onPages={handlePages}
        />
      </div>

      <div className="flex flex-col items-center gap-6">
        {Array.from({ length: pageCount }, (_, index) => (
          <div key={index} className="w-full">
            {showPageLabel || pageCount > 1 ? (
              <p className="mb-2 text-center text-xs text-muted-foreground">
                Page {index + 1} of {pageCount}
              </p>
            ) : null}
            <div
              className="mx-auto overflow-hidden bg-white shadow-lg ring-1 ring-border"
              style={scaledPageCss(activeScale)}
            >
              <div
                className="origin-top-left"
                style={{ transform: pageTranslateY(index, activeScale) }}
              >
                <div
                  ref={(node) => {
                    frameMountsRef.current[index] = node;
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}