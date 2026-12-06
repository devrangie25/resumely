"use client";

import { ResumeActions } from "@/components/dashboard/resume-actions";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getTemplateDisplayLabel } from "@/lib/resume/schema";

type ResumeCardProps = {
  id: string;
  title: string;
  templateId: string;
  updatedAt: string;
  updatedLabel: string;
};

export function ResumeCard({
  id,
  title,
  templateId,
  updatedAt,
  updatedLabel,
}: ResumeCardProps) {
  const templateLabel = getTemplateDisplayLabel(templateId);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="truncate">{title}</CardTitle>
        <CardDescription>
          Updated <time dateTime={updatedAt}>{updatedLabel}</time>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Badge variant="secondary">{templateLabel}</Badge>
      </CardContent>
      <CardFooter>
        <ResumeActions id={id} title={title} />
      </CardFooter>
    </Card>
  );
}
