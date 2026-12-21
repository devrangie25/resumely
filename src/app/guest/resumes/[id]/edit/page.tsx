import { GuestEditPage } from "@/components/guest/guest-edit-page";

export const metadata = {
  title: "Edit resume · Resumely",
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <GuestEditPage resumeId={id} />;
}