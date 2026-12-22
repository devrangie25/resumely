"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Bell,
  Download,
  FileText,
  Home,
  Mail,
  Menu,
  ScrollText,
  Search,
  Settings,
  Shield,
  Users,
} from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
import {
  adminPrimaryNav,
  adminSettingsNav,
  isAdminNavActive,
} from "@/components/admin/admin-nav";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { getInitials } from "@/lib/admin/initials";
import { cn } from "@/lib/utils";

const primaryIcons = {
  Dashboard: Home,
  Users: Users,
  Resumes: FileText,
  Downloads: Download,
  Emails: Mail,
  "Activity Logs": ScrollText,
} as const;

const settingsIcons = {
  "Admin Accounts": Shield,
  "System Settings": Settings,
} as const;

function BrandLink({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/admin"
      onClick={onClick}
      className="flex items-center gap-2 font-heading text-base font-semibold tracking-tight text-foreground"
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <FileText className="size-4" aria-hidden />
      </span>
      Resumely
    </Link>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Superadmin" className="grid gap-1">
        <p className="px-3 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
          Superadmin
        </p>
        {adminPrimaryNav.map((item) => {
          const Icon = primaryIcons[item.label];
          const active = isAdminNavActive(pathname, item.href, item.match);
          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary-50 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <nav aria-label="Settings" className="grid gap-1">
        <p className="px-3 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
          Settings
        </p>
        {adminSettingsNav.map((item) => {
          const Icon = settingsIcons[item.label];
          return (
            <span
              key={item.label}
              className="flex cursor-not-allowed items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground/60"
            >
              <Icon className="size-4 shrink-0" aria-hidden />
              {item.label}
            </span>
          );
        })}
      </nav>
    </div>
  );
}

export function AdminShell({
  email,
  children,
}: {
  email?: string;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const initials = getInitials(null, email);

  return (
    <div className="flex min-h-full bg-background">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r bg-card px-3 py-4 lg:flex">
        <div className="px-1 pb-6">
          <BrandLink />
        </div>
        <NavList />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b bg-card/90 backdrop-blur">
          <div className="flex items-center gap-2 px-3 py-3 sm:gap-3 sm:px-4 lg:px-6">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open navigation"
                onClick={() => setMenuOpen(true)}
              >
                <Menu className="size-4" />
              </Button>
              <SheetContent side="left" className="w-72 p-0" showCloseButton>
                <SheetHeader className="border-b">
                  <SheetTitle className="sr-only">Admin navigation</SheetTitle>
                  <BrandLink onClick={() => setMenuOpen(false)} />
                </SheetHeader>
                <div className="p-3">
                  <NavList onNavigate={() => setMenuOpen(false)} />
                </div>
              </SheetContent>
            </Sheet>

            <form
              action="/admin/users"
              className="relative hidden min-w-0 flex-1 md:block"
            >
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <Input
                name="q"
                type="search"
                placeholder="Search users..."
                className="h-9 rounded-full border-transparent bg-muted pl-9"
                aria-label="Search users"
              />
            </form>

            <div className="ml-auto flex items-center gap-1 sm:gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="icon" aria-label="Notifications" />
                  }
                >
                  <Bell className="size-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64">
                  <p className="px-2 py-3 text-sm text-muted-foreground">
                    No notifications yet.
                  </p>
                </DropdownMenuContent>
              </DropdownMenu>
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button
                      variant="ghost"
                      className="h-9 gap-2 px-1.5 sm:px-2"
                      aria-label="Account menu"
                    />
                  }
                >
                  <Avatar size="sm" className="bg-primary text-primary-foreground">
                    <AvatarFallback className="bg-primary text-[10px] font-medium text-primary-foreground">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden max-w-[12rem] truncate text-sm font-medium md:inline">
                    {email}
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="min-w-48">
                  {email ? (
                    <p className="px-2 py-1.5 text-xs text-muted-foreground md:hidden">
                      {email}
                    </p>
                  ) : null}
                  <DropdownMenuItem render={<Link href="/profile" />}>
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem render={<Link href="/dashboard" />}>
                    User dashboard
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <div className="px-1 py-1">
                    <LogoutButton />
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
          <form action="/admin/users" className="relative px-3 pb-3 md:hidden">
            <Search
              className="pointer-events-none absolute top-1/2 left-6 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              name="q"
              type="search"
              placeholder="Search users..."
              className="h-9 rounded-full border-transparent bg-muted pl-9"
              aria-label="Search users"
            />
          </form>
        </header>
        {children}
      </div>
    </div>
  );
}
