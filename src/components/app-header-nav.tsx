"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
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

export function AppHeaderNav({
  email,
  showAdmin,
}: {
  email?: string;
  showAdmin: boolean;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="flex shrink-0 items-center gap-1 sm:gap-2">
      <ThemeToggle />
      <nav
        aria-label="Account"
        className="hidden items-center gap-2 md:flex"
      >
        <Link
          href="/profile"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          Profile
        </Link>
        {showAdmin ? (
          <Link
            href="/admin"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Admin
          </Link>
        ) : null}
        {email ? (
          <p className="hidden max-w-[12rem] truncate text-sm text-muted-foreground lg:block">
            {email}
          </p>
        ) : null}
        <LogoutButton />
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
              Account
            </SheetTitle>
          </SheetHeader>
          {email ? (
            <p className="border-b px-4 py-3 text-sm text-muted-foreground">
              {email}
            </p>
          ) : null}
          <nav
            aria-label="Account mobile"
            className="flex flex-col gap-2 p-4"
          >
            <Link
              href="/profile"
              className={cn(buttonVariants({ variant: "outline" }), menuLinkClass)}
              onClick={closeMenu}
            >
              Profile
            </Link>
            {showAdmin ? (
              <Link
                href="/admin"
                className={cn(buttonVariants({ variant: "outline" }), menuLinkClass)}
                onClick={closeMenu}
              >
                Admin
              </Link>
            ) : null}
            <div className="pt-2">
              <LogoutButton />
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}