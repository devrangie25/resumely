import { parseGuestPhotoRef } from "@/lib/guest/config";
import { getGuestPhotoBlob } from "@/lib/guest/photos";
import { deleteAllGuestData, listResumes } from "@/lib/guest/repository";
import { importGuestResumes, updateResume } from "@/lib/resume/actions";
import { isTemplateId, type ResumeContent, type TemplateId } from "@/lib/resume/schema";
import { createClient } from "@/lib/supabase/client";

async function uploadPhotoForResume(
  userId: string,
  resumeId: string,
  blob: Blob,
): Promise<string | null> {
  const supabase = createClient();
  const path = `${userId}/${resumeId}.jpg`;
  const { error } = await supabase.storage
    .from("resume-photos")
    .upload(path, blob, { upsert: true, contentType: "image/jpeg" });
  if (error) {
    return null;
  }
  const { data } = supabase.storage.from("resume-photos").getPublicUrl(path);
  return `${data.publicUrl}?t=${Date.now()}`;
}

export async function migrateGuestResumesToAccount(): Promise<{
  error: string | null;
  imported: number;
}> {
  const records = await listResumes();
  if (!records.length) {
    return { error: null, imported: 0 };
  }

  const supabase = createClient();
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData.user) {
    return { error: "Sign in to import your guest resumes.", imported: 0 };
  }

  const photoBlobs: (Blob | null)[] = [];
  const payloads: {
    title: string;
    templateId: TemplateId;
    content: ResumeContent;
  }[] = [];

  for (const record of records) {
    let content = structuredClone(record.content);
    const photoRef = parseGuestPhotoRef(content.personal.photoUrl);
    let blob: Blob | null = null;
    if (photoRef) {
      blob = await getGuestPhotoBlob(photoRef);
      content = {
        ...content,
        personal: { ...content.personal, photoUrl: "" },
      };
    }
    photoBlobs.push(blob);

    const templateId: TemplateId = isTemplateId(record.templateId)
      ? record.templateId
      : "classic";

    payloads.push({
      title: record.title,
      templateId,
      content,
    });
  }

  const result = await importGuestResumes(payloads);
  if (result.error) {
    return { error: result.error, imported: result.ids.length };
  }

  for (let i = 0; i < result.ids.length; i += 1) {
    const blob = photoBlobs[i];
    const serverId = result.ids[i];
    const content = payloads[i]?.content;
    if (!blob || !serverId || !content) {
      continue;
    }
    const publicUrl = await uploadPhotoForResume(
      userData.user.id,
      serverId,
      blob,
    );
    if (publicUrl) {
      await updateResume(serverId, {
        content: {
          ...content,
          personal: { ...content.personal, photoUrl: publicUrl },
        },
      });
    }
  }

  await deleteAllGuestData();
  return { error: null, imported: result.ids.length };
}