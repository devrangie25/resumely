"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { ProfileCompletionItem } from "@/lib/profile/completion";
import { profileCompletionItemHref } from "@/lib/profile/section-navigation";
import type { ResumeContent } from "@/lib/resume/schema";
import { cn } from "cn";

const INITIAL_VISIBLE = 3;

export function ProfileCompletionChecklist({
  items,
  navigationContent,
}: {
  items: ProfileCompletionItem[];
  navigationContent: Pick<ResumeContent, "personal" | "summary">;
}) {
  const [expanded, setExpanded] = useState(false);
  const canCollapse = items.length > INITIAL_VISIBLE;
  const visibleItems = expanded ? items : items.slice(0, INITIAL_VISIBLE);
  const hiddenCount = items.length - INITIAL_VISIBLE;

  return (
    <div className="mt-4">
      <ul className="flex flex-col gap-1.5">
        {visibleItems.map((item) => (
          <li key={item.id}>
            <Link
              href={profileCompletionItemHref(item.id, navigationContent)}
              className={cn(
                "text-sm text-primary underline-offset-4 hover:underline",
              )}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
      {canCollapse ? (
        <Button
          type="button"
          variant="link"
          className="mt-1.5 h-auto p-0 text-sm font-normal text-muted-foreground hover:text-primary"
          aria-expanded={expanded}
          onClick={() => setExpanded((current) => !current)}
        >
          {expanded
            ? "Show less"
            : `Show ${hiddenCount} more ${hiddenCount === 1 ? "step" : "steps"}`}
        </Button>
      ) : null}
    </div>
  );
}