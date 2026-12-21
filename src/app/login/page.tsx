import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Sign in",
  description:
    "Sign in to Resumely to access your saved resumes, profile, and PDF downloads.",
  pathname: "/login",
});

export default function LoginPage() {
  return (
    <AuthShell
      variant="login"
      title="Welcome back"
      description="Please sign in to your account to continue."
      footer={
        <>
          New to Resumely?{" "}
          <Link
            href="/register"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Create an account
          </Link>
        </>
      }
    >
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading…</p>}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}