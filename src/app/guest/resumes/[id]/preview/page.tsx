import { GuestPreviewPage } from "@/components/guest/guest-preview-page";

export const metadata = {
  title: "Preview resume · Resumely",
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GuestPreviewPage resumeId={id} />;
}