import Dexie, { type Table } from "dexie";

import { GUEST_DB_NAME } from "@/lib/guest/config";
import type { ResumeContent, TemplateId } from "@/lib/resume/schema";

export type GuestResumeRow = {
  id: string;
  guestId: string;
  title: string;
  templateId: TemplateId;
  content: ResumeContent;
  createdAt: number;
  updatedAt: number;
};

export type GuestPhotoRow = {
  resumeId: string;
  blob: Blob;
};

export class GuestDatabase extends Dexie {
  resumes!: Table<GuestResumeRow, string>;
  photos!: Table<GuestPhotoRow, string>;

  constructor() {
    super(GUEST_DB_NAME);
    this.version(1).stores({
      resumes: "id, guestId, updatedAt",
      photos: "resumeId",
    });
  }
}

let dbInstance: GuestDatabase | null = null;

export function getGuestDb(): GuestDatabase {
  if (!dbInstance) {
    dbInstance = new GuestDatabase();
  }
  return dbInstance;
}

/** For tests — reset singleton. */
export function resetGuestDbForTests() {
  dbInstance = null;
}