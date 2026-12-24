import { format, isValid, parse } from "date-fns";

/** Human-readable month/year stored on resumes (e.g. "Mar 2021"). */
export const RESUME_MONTH_YEAR_FORMAT = "MMM yyyy";

const PARSE_FORMATS = [
  "yyyy-MM",
  "yyyy-MM-dd",
  "MMM yyyy",
  "MMMM yyyy",
  "MM/yyyy",
  "yyyy",
] as const;

export function parseResumeDate(value: string): Date | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return undefined;
  }

  for (const pattern of PARSE_FORMATS) {
    const parsed = parse(trimmed, pattern, new Date());
    if (isValid(parsed)) {
      return parsed;
    }
  }

  return undefined;
}

export function formatResumeDateForStorage(date: Date): string {
  return format(date, RESUME_MONTH_YEAR_FORMAT);
}

export function formatResumeDateLabel(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }
  if (/^\d{4}$/.test(trimmed)) {
    return trimmed;
  }
  const parsed = parseResumeDate(trimmed);
  if (parsed) {
    return format(parsed, RESUME_MONTH_YEAR_FORMAT);
  }
  return trimmed;
}