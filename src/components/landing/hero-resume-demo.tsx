"use client";

import { cn } from "cn";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { animate } from "animejs";

import { usePrefersReducedMotion } from "@/components/landing/use-prefers-reduced-motion";
import { ScaledPreview } from "@/components/resume/scaled-preview";
import {
  activeHeroField,
  HERO_DEMO_COPY,
  HERO_DEMO_TEMPLATE,
  heroDemoContent,
  type HeroEditorField,
} from "@/lib/landing/hero-demo";
import { emptyResumeContent } from "@/lib/resume/defaults";
import type { ResumeContent } from "@/lib/resume/schema";

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });
}

function EditorField({
  label,
  value,
  active,
  placeholder,
  multiline,
}: {
  label: string;
  value: string;
  active: boolean;
  placeholder?: string;
  multiline?: boolean;
}) {
  const showPlaceholder = !value && placeholder;
  return (
    <div
      className={cn(
        "rounded-lg border px-3 py-2 transition-colors duration-300",
        active
          ? "border-primary/40 bg-primary-50/50 shadow-sm ring-2 ring-primary/15 dark:bg-primary-50/10"
          : "border-border/80 bg-background/80",
      )}
    >
      <p className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
        {label}
      </p>
      {multiline ? (
        <p
          className={cn(
            "mt-1 min-h-[2.5rem] whitespace-pre-line text-xs leading-5",
            showPlaceholder ? "text-muted-foreground/70" : "text-foreground",
          )}
        >
          {showPlaceholder ? placeholder : value}
        </p>
      ) : (
        <p
          className={cn(
            "mt-1 truncate text-xs",
            showPlaceholder ? "text-muted-foreground/70" : "text-foreground",
          )}
        >
          {showPlaceholder ? placeholder : value}
        </p>
      )}
    </div>
  );
}

function previewWithPartialName(partial: string): ResumeContent {
  const content = emptyResumeContent();
  content.personal.fullName = partial;
  return content;
}

function DemoShell({
  editor,
  preview,
  previewFrameRef,
  shellRef,
  showCursor,
  pausedHandlers,
}: {
  editor: ReactNode;
  preview: ReactNode;
  previewFrameRef: RefObject<HTMLDivElement | null>;
  shellRef?: RefObject<HTMLDivElement | null>;
  showCursor?: boolean;
  pausedHandlers?: {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onFocusCapture: () => void;
    onBlurCapture: (event: FocusEvent<HTMLDivElement>) => void;
  };
}) {
  return (
    <div
      ref={shellRef}
      className="relative w-full"
      aria-label="Resume editor demonstration"
      {...pausedHandlers}
    >
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-br from-primary-200/30 via-primary-50/20 to-transparent blur-2xl dark:from-primary-500/10 dark:via-transparent" />
      <div className="overflow-hidden rounded-2xl border bg-card/90 shadow-xl shadow-primary-500/5 ring-1 ring-border/80 backdrop-blur-sm">
        <div className="flex items-center gap-2 border-b bg-muted/50 px-3 py-2">
          <span className="size-2 rounded-full bg-danger/80" aria-hidden />
          <span className="size-2 rounded-full bg-warning/80" aria-hidden />
          <span className="size-2 rounded-full bg-success/80" aria-hidden />
          <p className="ml-2 text-[11px] font-medium text-muted-foreground">
            Live editor preview
          </p>
        </div>
        <div className="grid gap-4 p-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-5 lg:p-5">
          <div className="hidden min-w-0 flex-col gap-2 sm:flex">{editor}</div>
          <div
            ref={previewFrameRef}
            className="relative flex min-h-[280px] items-start justify-center rounded-xl bg-gradient-to-b from-muted/80 to-muted/40 p-3 sm:min-h-[320px]"
          >
            {preview}
            {showCursor ? (
              <div
                className="pointer-events-none absolute top-[28%] left-[18%] hidden h-4 w-0.5 bg-primary sm:block"
                aria-hidden
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroResumeDemoStatic() {
  const previewFrameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.34);
  const content = heroDemoContent(7);

  useLayoutEffect(() => {
    const frame = previewFrameRef.current;
    if (!frame) return;
    const update = () => {
      const pageWidthPx = (210 / 25.4) * 96;
      setScale(Math.min(0.38, (frame.clientWidth - 4) / pageWidthPx));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const editor = (
    <>
      <EditorField label="Full name" value={HERO_DEMO_COPY.fullName} active={false} />
      <EditorField
        label="Professional title"
        value={HERO_DEMO_COPY.headline}
        active={false}
      />
      <EditorField
        label="Contact"
        value={`${HERO_DEMO_COPY.email} · ${HERO_DEMO_COPY.location}`}
        active={false}
      />
      <EditorField
        label="Summary"
        value={HERO_DEMO_COPY.summary}
        active={false}
        multiline
      />
      <EditorField
        label="Experience"
        value={`• ${HERO_DEMO_COPY.experience.bullets.join("\n• ")}`}
        active={false}
        multiline
      />
      <EditorField
        label="Skills & education"
        value={`${HERO_DEMO_COPY.skills.slice(0, 3).join(", ")}… · ${HERO_DEMO_COPY.education.degree} ${HERO_DEMO_COPY.education.field}`}
        active={false}
      />
    </>
  );

  return (
    <DemoShell
      previewFrameRef={previewFrameRef}
      editor={editor}
      preview={
        <ScaledPreview
          content={content}
          templateId={HERO_DEMO_TEMPLATE}
          scale={scale}
          decorative
        />
      }
    />
  );
}

function HeroResumeDemoAnimated() {
  const shellRef = useRef<HTMLDivElement>(null);
  const previewFrameRef = useRef<HTMLDivElement>(null);

  const [previewContent, setPreviewContent] = useState<ResumeContent>(() =>
    heroDemoContent(0),
  );
  const [editorName, setEditorName] = useState("");
  const [editorHeadline, setEditorHeadline] = useState("");
  const [editorSummary, setEditorSummary] = useState("");
  const [editorBullets, setEditorBullets] = useState<string[]>([]);
  const [stage, setStage] = useState(0);
  const [scale, setScale] = useState(0.34);
  const [paused, setPaused] = useState(false);

  const activeField = activeHeroField(stage);

  useLayoutEffect(() => {
    const frame = previewFrameRef.current;
    if (!frame) return;
    const update = () => {
      const pageWidthPx = (210 / 25.4) * 96;
      setScale(Math.min(0.38, (frame.clientWidth - 4) / pageWidthPx));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const shell = shellRef.current;
    const frame = previewFrameRef.current;
    if (!shell || !frame) return;

    let cancelled = false;
    let visible = true;

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.15 },
    );
    visibilityObserver.observe(shell);

    async function typeText(
      text: string,
      onUpdate: (value: string) => void,
      charDelay = 42,
    ) {
      for (let index = 0; index <= text.length; index += 1) {
        if (cancelled) return;
        while (paused || !visible) {
          await sleep(120);
          if (cancelled) return;
        }
        onUpdate(text.slice(0, index));
        await sleep(charDelay);
      }
    }

    async function runCycle() {
      setStage(0);
      setEditorName("");
      setEditorHeadline("");
      setEditorSummary("");
      setEditorBullets([]);
      setPreviewContent(heroDemoContent(0));

      animate(frame as HTMLDivElement, {
        opacity: [0.35, 1],
        scale: [0.97, 1],
        duration: 500,
        ease: "out(3)",
      });

      setStage(1);
      await typeText(HERO_DEMO_COPY.fullName, (partial) => {
        setEditorName(partial);
        setPreviewContent(previewWithPartialName(partial));
      });

      setStage(2);
      await typeText(HERO_DEMO_COPY.headline, (partial) => {
        setEditorHeadline(partial);
        const content = previewWithPartialName(HERO_DEMO_COPY.fullName);
        content.personal.headline = partial;
        setPreviewContent(content);
      });

      setStage(3);
      setPreviewContent(heroDemoContent(3));

      setStage(4);
      await typeText(HERO_DEMO_COPY.summary, (partial) => {
        setEditorSummary(partial);
        const content = heroDemoContent(3);
        content.summary = partial;
        setPreviewContent(content);
      });

      setStage(5);
      setPreviewContent(heroDemoContent(5));

      setStage(6);
      const completedBullets: string[] = [];
      for (const bullet of HERO_DEMO_COPY.experience.bullets) {
        await typeText(bullet, (partial) => {
          const next = [...completedBullets, partial];
          setEditorBullets(next);
          const content = heroDemoContent(5);
          content.experience[0].bullets = next;
          setPreviewContent(content);
        });
        completedBullets.push(bullet);
        setEditorBullets([...completedBullets]);
        setPreviewContent(heroDemoContent(6));
      }

      setStage(7);
      setPreviewContent(heroDemoContent(7));
      await sleep(2600);
    }

    async function loop() {
      while (!cancelled) {
        if (!visible || paused) {
          await sleep(200);
          continue;
        }
        await runCycle();
      }
    }

    void loop();

    return () => {
      cancelled = true;
      visibilityObserver.disconnect();
    };
  }, [paused]);

  const fieldActive = (field: HeroEditorField) => activeField === field;

  const editor = (
    <>
      <EditorField
        label="Full name"
        value={editorName}
        active={fieldActive("fullName")}
        placeholder="Your name"
      />
      <EditorField
        label="Professional title"
        value={editorHeadline}
        active={fieldActive("headline")}
        placeholder="Role or headline"
      />
      <EditorField
        label="Contact"
        value={
          stage >= 3
            ? `${HERO_DEMO_COPY.email} · ${HERO_DEMO_COPY.location}`
            : ""
        }
        active={fieldActive("contact")}
        placeholder="Email and location"
      />
      <EditorField
        label="Summary"
        value={editorSummary}
        active={fieldActive("summary")}
        placeholder="Short professional summary"
        multiline
      />
      <EditorField
        label="Experience"
        value={
          editorBullets.length > 0
            ? `• ${editorBullets.join("\n• ")}`
            : stage >= 5
              ? `${HERO_DEMO_COPY.experience.title} · ${HERO_DEMO_COPY.experience.company}`
              : ""
        }
        active={fieldActive("experience")}
        placeholder="Roles and impact"
        multiline
      />
      <EditorField
        label="Skills & education"
        value={
          stage >= 7
            ? `${HERO_DEMO_COPY.skills.slice(0, 3).join(", ")}… · ${HERO_DEMO_COPY.education.degree} ${HERO_DEMO_COPY.education.field}`
            : ""
        }
        active={fieldActive("skills")}
        placeholder="Skills, degrees"
      />
    </>
  );

  return (
    <DemoShell
      shellRef={shellRef}
      previewFrameRef={previewFrameRef}
      showCursor
      pausedHandlers={{
        onMouseEnter: () => setPaused(true),
        onMouseLeave: () => setPaused(false),
        onFocusCapture: () => setPaused(true),
        onBlurCapture: (event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node)) {
            setPaused(false);
          }
        },
      }}
      editor={editor}
      preview={
        <ScaledPreview
          content={previewContent}
          templateId={HERO_DEMO_TEMPLATE}
          scale={scale}
          decorative
        />
      }
    />
  );
}

export function HeroResumeDemo() {
  const reduceMotion = usePrefersReducedMotion();
  if (reduceMotion) {
    return <HeroResumeDemoStatic />;
  }
  return <HeroResumeDemoAnimated />;
}