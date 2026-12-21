import type { TemplateFamily, TemplateId } from "@/lib/resume/schema";
import {
  TEMPLATE_VARIANTS,
  variantsForFamily,
} from "@/lib/resume/schema";

export type TemplateLandingSlug = "modern" | "minimal" | "traditional";

const SLUG_TO_FAMILY: Record<TemplateLandingSlug, TemplateFamily> = {
  modern: "modern",
  minimal: "minimal",
  traditional: "classic",
};

export function familyForTemplateLandingSlug(
  slug: TemplateLandingSlug,
): TemplateFamily {
  return SLUG_TO_FAMILY[slug];
}

export type TemplateLandingContent = {
  slug: TemplateLandingSlug | "hub" | "ats";
  pathname: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  highlights: string[];
  showcaseTemplateId: TemplateId;
  family?: TemplateFamily;
};

export function getTemplateLandingContent(
  key: TemplateLandingContent["slug"],
): TemplateLandingContent {
  switch (key) {
    case "hub":
      return {
        slug: "hub",
        pathname: "/resume-templates",
        h1: "Free professional resume templates",
        metaTitle:
          "Free Resume Templates – Modern, Minimal & Traditional | Resumely",
        metaDescription:
          "Browse free resume templates for every style. Pick Modern, Minimal, or Traditional designs, customize online, and download your resume as a PDF.",
        intro:
          "Resumely includes multiple template families so you can match your industry, experience level, and personal brand. Every design supports live preview, editable sections, and PDF export — start free in guest mode or with an account.",
        highlights: [
          `${TEMPLATE_VARIANTS.length} polished designs across three families`,
          "Editable sections with live preview and multi-page pagination",
          "Download your finished resume as a PDF",
          "Switch templates without retyping your content",
        ],
        showcaseTemplateId: "modern",
      };
    case "modern":
      return {
        slug: "modern",
        pathname: "/resume-templates/modern",
        family: "modern",
        h1: "Modern resume templates",
        metaTitle:
          "Modern Resume Templates – Free Online CV Designs | Resumely",
        metaDescription:
          "Build a modern resume online with sidebar layouts, skill bars, and clean typography. Free templates you can customize and download as PDF.",
        intro:
          "Modern resume templates use structured layouts, accent colors, and clear visual hierarchy — ideal for tech, design, marketing, and other forward-looking roles. Customize colors and icons, then export a professional PDF.",
        highlights: [
          `${variantsForFamily("modern").length} Modern family variants`,
          "Sidebar layouts with skills, languages, and contact blocks",
          "Portrait and infographic header options",
          "Built for on-screen reading and printable PDFs",
        ],
        showcaseTemplateId: "modern",
      };
    case "minimal":
      return {
        slug: "minimal",
        pathname: "/resume-templates/minimal",
        family: "minimal",
        h1: "Minimal resume templates",
        metaTitle:
          "Minimal Resume Templates – Clean & ATS-Friendly | Resumely",
        metaDescription:
          "Create a minimal resume with calm whitespace and strong typography. Free editable templates with PDF download.",
        intro:
          "Minimal templates let your experience speak first. These designs favor readable type, generous spacing, and restrained ornament — great for consultants, analysts, and anyone who wants a focused one-page story.",
        highlights: [
          `${variantsForFamily("minimal").length} Minimal family variants`,
          "Content-first layouts with clear section headings",
          "Works well for students and career changers",
          "Pairs with straightforward PDF export",
        ],
        showcaseTemplateId: "minimal",
      };
    case "traditional":
      return {
        slug: "traditional",
        pathname: "/resume-templates/traditional",
        family: "classic",
        h1: "Traditional resume templates",
        metaTitle:
          "Traditional Resume Templates – Classic CV Layouts | Resumely",
        metaDescription:
          "Use traditional resume templates with serif typography and formal structure. Free online resume builder with PDF export.",
        intro:
          "Traditional (Classic) templates follow conventions hiring teams expect in finance, law, academia, and executive roles. Centered mastheads, timeline columns, and serif body copy present a polished, formal CV.",
        highlights: [
          `${variantsForFamily("classic").length} Classic family variants`,
          "Formal typography with rules and structured sections",
          "Options for executive, academic, and corporate tones",
          "Many layouts designed for ATS parsing",
        ],
        showcaseTemplateId: "classic",
      };
    case "ats":
      return {
        slug: "ats",
        pathname: "/ats-friendly-resume-templates",
        h1: "ATS-friendly resume templates",
        metaTitle:
          "ATS-Friendly Resume Templates – Free Resume Builder | Resumely",
        metaDescription:
          "Choose ATS-friendly resume templates with clear headings and simple structure. Build and download a professional resume online for free.",
        intro:
          "Applicant tracking systems scan resumes for standard section titles, readable text, and predictable layout. Resumely Classic and Minimal families emphasize linear content, semantic headings, and text-based PDF export.",
        highlights: [
          "Use standard section names: Experience, Education, Skills",
          "Prefer Classic and Minimal families for simpler parsing",
          "Export text-based PDFs instead of image-only resumes",
          "Preview pagination before you submit applications",
        ],
        showcaseTemplateId: "classic",
      };
    default: {
      const never: never = key;
      throw new Error(`Unknown template landing: ${String(never)}`);
    }
  }
}