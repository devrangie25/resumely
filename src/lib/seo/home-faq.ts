import { GUEST_RESUME_LIMIT, GUEST_TTL_DAYS } from "@/lib/guest/config";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const HOME_FAQ_ITEMS: FaqItem[] = [
  {
    id: "free",
    question: "Is Resumely a free resume builder?",
    answer:
      "Yes. Resumely is a free online resume builder. There are no subscriptions or in-app purchases — create, edit, preview, and download your resume as a PDF at no cost.",
  },
  {
    id: "account",
    question: "Can I create a resume online without registration?",
    answer:
      "Yes. Use guest mode to build, edit, preview, and download PDFs on this device without an account. Create a free account when you want cloud backup and access from other devices.",
  },
  {
    id: "pdf",
    question: "Can I download my resume as a PDF?",
    answer:
      "Yes. From preview, download a text-based PDF suitable for job applications, email attachments, and printing.",
  },
  {
    id: "templates",
    question: "What resume templates are available?",
    answer:
      "Choose from Modern, Minimal, and Classic (traditional) template families with multiple designs each. Switch templates in the editor while keeping your content intact.",
  },
  {
    id: "ats",
    question: "Are Resumely templates ATS-friendly?",
    answer:
      "Classic and Minimal layouts use straightforward typography and clear section headings that parse well in many applicant tracking systems. For strict ATS workflows, prefer simpler templates and standard section titles.",
  },
  {
    id: "edit-later",
    question: "Can I edit my resume later?",
    answer:
      "Guest drafts autosave locally in your browser. Signed-in users save resumes to their account so they can continue editing from anywhere.",
  },
  {
    id: "guest-storage",
    question: "Where are guest resumes saved?",
    answer: `Guest resumes are stored locally on your device (IndexedDB), not on Resumely servers. You can keep up to ${GUEST_RESUME_LIMIT} resumes; activity is retained for ${GUEST_TTL_DAYS} days on that device.`,
  },
  {
    id: "devices",
    question: "Can I access resumes across devices?",
    answer:
      "Guest mode is limited to the browser where you created the resume. Register for a free account to sync resumes across devices.",
  },
];