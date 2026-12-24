"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import {
  parseProfileSectionParam,
  profileSectionElementId,
} from "@/lib/profile/section-navigation";

const DEFAULT_OPEN = ["personal", "summary", "experience", "education"];

export function useProfileSectionNavigation() {
  const searchParams = useSearchParams();
  const sectionParam = searchParams.get("section");
  const focusParam = searchParams.get("focus");
  const [accordionOpen, setAccordionOpen] = useState<string[]>(DEFAULT_OPEN);
  const handledKey = useRef<string | null>(null);

  useEffect(() => {
    const section = parseProfileSectionParam(sectionParam);
    if (!section) {
      return;
    }

    const key = `${section}:${focusParam ?? ""}`;
    if (handledKey.current === key) {
      return;
    }
    handledKey.current = key;

    setAccordionOpen((current) =>
      current.includes(section) ? current : [...current, section],
    );

    const scrollTarget = focusParam
      ? document.getElementById(focusParam)
      : document.getElementById(profileSectionElementId(section));

    const runScroll = () => {
      const element = scrollTarget;
      if (!element) {
        return;
      }
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      if (focusParam && element instanceof HTMLInputElement) {
        element.focus({ preventScroll: true });
      }
      if (focusParam && element instanceof HTMLTextAreaElement) {
        element.focus({ preventScroll: true });
      }
    };

    const frame = window.requestAnimationFrame(() => {
      window.setTimeout(runScroll, 120);
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [sectionParam, focusParam]);

  return { accordionOpen, setAccordionOpen };
}