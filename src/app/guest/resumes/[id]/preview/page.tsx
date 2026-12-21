import { GuestPreviewPage } from "@/components/guest/guest-preview-page";

import type { Metadata } from "next";

import { privateAppMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  title: "Preview resume",
  ...privateAppMetadata,
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GuestPreviewPage resumeId={id} />;
}