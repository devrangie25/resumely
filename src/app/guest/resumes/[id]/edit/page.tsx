import type { Metadata } from "next";

import { GuestEditPage } from "@/components/guest/guest-edit-page";
import { privateAppMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = {
  title: "Edit resume",
  ...privateAppMetadata,
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GuestEditPage resumeId={id} />;
}