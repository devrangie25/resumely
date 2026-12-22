import { emptyResumeContent } from "../../src/lib/resume/defaults";
import { multipageSampleResumes } from "../../src/lib/resume/multipage-samples";
import {
  SECTION_IDS,
  type ResumeContent,
} from "../../src/lib/resume/schema";

export const basicMinimalContent: ResumeContent = {
  ...emptyResumeContent(),
  personal: {
    ...emptyResumeContent().personal,
    fullName: "Alex Minimal",
    email: "alex@example.com",
  },
};

export const sparseEmptySectionsContent: ResumeContent = {
  ...emptyResumeContent(),
  personal: {
    ...emptyResumeContent().personal,
    fullName: "Sparse Sections",
  },
  sectionVisibility: Object.fromEntries(
    SECTION_IDS.map((id) => [id, false]),
  ) as ResumeContent["sectionVisibility"],
};

const longToken =
  "Supercalifragilisticexpialidocious WRAPTEST " + "wrapped ".repeat(40);

export function longWrappingContent(): ResumeContent {
  return {
    ...emptyResumeContent(),
    personal: {
      ...emptyResumeContent().personal,
      fullName: "Long Wrap Tester",
      headline: longToken,
      location: "A very long location string that should wrap across multiple lines in narrow template columns without clipping horizontally",
    },
    summary: `${longToken} ${"Paragraph fragment. ".repeat(40)}`,
    sectionVisibility: {
      ...emptyResumeContent().sectionVisibility,
      experience: false,
      education: false,
      skills: false,
      projects: false,
      certifications: false,
      languages: false,
      awards: false,
      references: false,
    },
  };
}

/** Elena Vargas classic sample (~3 preview pages). */
export function longMultipageContent(): ResumeContent {
  const sample = multipageSampleResumes.find(
    (row) => row.templateId === "classic",
  );
  if (!sample) {
    throw new Error("Missing classic multipage fixture");
  }
  return structuredClone(sample.content);
}

export function editMarkerContent(marker: string): ResumeContent {
  return {
    ...basicMinimalContent,
    personal: {
      ...basicMinimalContent.personal,
      fullName: marker,
    },
    summary: `Marker summary ${marker}`,
  };
}