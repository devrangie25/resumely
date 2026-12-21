import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Create a free account",
  description:
    "Register for Resumely to save resumes in the cloud, switch devices, and download professional PDFs.",
  pathname: "/register",
});

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      description="Build a professional resume in minutes."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="underline underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading...</p>}>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
