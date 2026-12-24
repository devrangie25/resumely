"use client";

import { CalendarIcon } from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  formatResumeDateForStorage,
  formatResumeDateLabel,
  parseResumeDate,
} from "@/lib/resume/date-field";
import { cn } from "cn";

type ResumeDatePickerProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  id?: string;
};

export function ResumeDatePicker({
  value,
  onChange,
  disabled,
  placeholder = "Select month",
  id,
}: ResumeDatePickerProps) {
  const [open, setOpen] = useState(false);
  const selected = useMemo(() => parseResumeDate(value), [value]);
  const label = formatResumeDateLabel(value);
  const currentYear = new Date().getFullYear();

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={disabled}
        render={
          <Button
            id={id}
            type="button"
            variant="outline"
            disabled={disabled}
            className={cn(
              "h-9 w-full justify-start gap-2 px-2.5 font-normal",
              !label && "text-muted-foreground",
            )}
          />
        }
      >
        <CalendarIcon className="size-4 shrink-0 opacity-70" aria-hidden />
        <span className="truncate">{label || placeholder}</span>
      </PopoverTrigger>
      <PopoverContent className="w-auto gap-0 p-0" align="start">
        <Calendar
          mode="single"
          captionLayout="dropdown"
          startMonth={new Date(1960, 0)}
          endMonth={new Date(currentYear + 5, 11)}
          defaultMonth={selected}
          selected={selected}
          onSelect={(date) => {
            if (!date) {
              return;
            }
            onChange(formatResumeDateForStorage(date));
            setOpen(false);
          }}
        />
        <div className="border-t border-border p-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="w-full"
            disabled={!value.trim()}
            onClick={() => {
              onChange("");
              setOpen(false);
            }}
          >
            Clear date
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}