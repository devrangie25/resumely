"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function GuestHeaderNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="flex shrink-0 items-center gap-1">
      <ThemeToggle />
      <nav aria-label="Primary" className="hidden md:block">
        <Link
          href="/guest"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          My resumes
        </Link>
      </nav>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-9 md:hidden"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <Menu className="size-5" aria-hidden />
        </Button>
        <SheetContent
          side="right"
          className="flex w-[min(100vw-2rem,18rem)] flex-col gap-0 p-0"
          showCloseButton
        >
          <SheetHeader className="border-b px-4 py-3">
            <SheetTitle className="text-left font-heading text-base">
              Menu
            </SheetTitle>
          </SheetHeader>
          <nav
            aria-label="Primary mobile"
            className="flex flex-col gap-2 p-4"
          >
            <Link
              href="/guest"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "w-full justify-center",
              )}
              onClick={closeMenu}
            >
              My resumes
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}