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

const menuLinkClass = "w-full justify-center";

export function SiteHeaderNav({ isSignedIn }: { isSignedIn: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="flex shrink-0 items-center gap-1 sm:gap-2">
      <ThemeToggle />
      <nav
        aria-label="Primary"
        className="hidden items-center gap-1 md:flex md:gap-2"
      >
        <Link
          href="/resume-templates"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          Templates
        </Link>
        {isSignedIn ? (
          <Link
            href="/dashboard"
            className={buttonVariants({ size: "sm" })}
          >
            Dashboard
          </Link>
        ) : (
          <>
            <Link
              href="/guest"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Build as guest
            </Link>
            <Link
              href="/login"
              className={buttonVariants({ variant: "ghost", size: "sm" })}
            >
              Sign in
            </Link>
            <Link href="/register" className={buttonVariants({ size: "sm" })}>
              Create account
            </Link>
          </>
        )}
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
              href="/resume-templates"
              className={cn(buttonVariants({ variant: "outline" }), menuLinkClass)}
              onClick={closeMenu}
            >
              Templates
            </Link>
            {isSignedIn ? (
              <Link
                href="/dashboard"
                className={cn(buttonVariants(), menuLinkClass)}
                onClick={closeMenu}
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/guest"
                  className={cn(buttonVariants({ variant: "outline" }), menuLinkClass)}
                  onClick={closeMenu}
                >
                  Build as guest
                </Link>
                <Link
                  href="/login"
                  className={cn(buttonVariants({ variant: "outline" }), menuLinkClass)}
                  onClick={closeMenu}
                >
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className={cn(buttonVariants(), menuLinkClass)}
                  onClick={closeMenu}
                >
                  Create account
                </Link>
              </>
            )}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}