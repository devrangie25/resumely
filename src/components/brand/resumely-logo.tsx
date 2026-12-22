/* eslint-disable @next/next/no-img-element -- Brand PNG lockups for crisp header/footer rendering. */
import Link from "next/link";

import { BRAND_ASSETS } from "@/lib/brand/assets";
import { cn } from "@/lib/utils";

type ResumelyLogoProps = {
  href?: string;
  className?: string;
  /** Lockup height in Tailwind size scale (default: h-8). */
  heightClass?: string;
  priority?: boolean;
  onClick?: () => void;
};

function LogoImages({
  heightClass,
  priority,
}: Pick<ResumelyLogoProps, "heightClass" | "priority">) {
  const shared = cn(
    "h-auto w-auto max-w-none object-contain object-left",
    heightClass,
  );

  return (
    <>
      <img
        src={BRAND_ASSETS.logo.light}
        alt=""
        width={394}
        height={94}
        className={cn(shared, "dark:hidden")}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
      />
      <img
        src={BRAND_ASSETS.logo.dark}
        alt=""
        width={394}
        height={94}
        className={cn(shared, "hidden dark:block")}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
      />
    </>
  );
}

export function ResumelyLogo({
  href = "/",
  className,
  heightClass = "h-5 min-[400px]:h-6 md:h-7",
  priority = false,
  onClick,
}: ResumelyLogoProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn("inline-flex shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background", className)}
      aria-label="Resumely home"
    >
      <LogoImages heightClass={heightClass} priority={priority} />
    </Link>
  );
}

type ResumelyLogoMarkProps = {
  className?: string;
  heightClass?: string;
  href?: string;
  onClick?: () => void;
};

export function ResumelyLogoMark({
  className,
  heightClass = "h-8",
  href,
  onClick,
}: ResumelyLogoMarkProps) {
  const shared = cn("aspect-square w-auto object-contain", heightClass);

  const mark = (
  <>
      <img
        src={BRAND_ASSETS.favicon.light}
        alt=""
        width={144}
        height={144}
        className={cn(shared, "rounded-md dark:hidden")}
        decoding="async"
      />
      <img
        src={BRAND_ASSETS.favicon.dark}
        alt=""
        width={144}
        height={144}
        className={cn(shared, "hidden rounded-md dark:block")}
        decoding="async"
      />
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-label="Resumely home"
        className={cn(
          "inline-flex shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className,
        )}
      >
        {mark}
      </Link>
    );
  }

  return (
    <span
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-hidden
    >
      {mark}
    </span>
  );
}