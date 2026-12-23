import type { LegalSection } from "@/lib/legal/document";
import { legalDocumentTocItems } from "@/lib/legal/document";

export const TERMS_OF_USE_LAST_UPDATED = "December 23, 2026";

/**
 * Terms of Use aligned with Resumely's current implementation.
 * Update when product behavior, integrations, or licensing change.
 */
export const TERMS_OF_USE_SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    blocks: [
      {
        type: "paragraph",
        text: 'These Terms of Use ("Terms") govern your access to and use of Resumely ("we," "us," or "our"), including our website, resume builder, templates, previews, PDF downloads, optional email delivery, and related features (collectively, the "Service").',
      },
      {
        type: "paragraph",
        text: "By accessing or using the Service, you agree to these Terms and our Privacy Policy. If you do not agree, do not use the Service.",
      },
    ],
  },
  {
    id: "service-description",
    title: "2. Description of the Service",
    blocks: [
      {
        type: "paragraph",
        text: "Resumely is a free online resume builder. You can choose templates, edit resume content, preview layouts, and generate PDF files in your browser. The Service does not include paid subscriptions or in-app billing.",
      },
      {
        type: "list",
        items: [
          "Registered users can save resumes and profile information in our cloud database.",
          "Guest users can build resumes stored locally in the browser without creating an account.",
          "PDF generation runs client-side; we do not automatically store PDF files on our servers unless you use optional email delivery.",
          "When configured, outbound resume email is sent through Resend using content you submit.",
        ],
      },
    ],
  },
  {
    id: "eligibility-accounts",
    title: "3. Eligibility and Accounts",
    blocks: [
      {
        type: "paragraph",
        text: "You must be able to form a binding contract in your jurisdiction to use the Service. You are responsible for the accuracy of information you provide and for maintaining the confidentiality of your account credentials.",
      },
      {
        type: "list",
        items: [
          "You may register with email and password or sign in through supported OAuth providers (such as Google or GitHub), subject to those providers' terms.",
          "You must provide a valid email address and keep your account information current.",
          "You may not share your account in a way that compromises security or violates these Terms.",
          "Notify us promptly if you suspect unauthorized access to your account.",
        ],
      },
    ],
  },
  {
    id: "guest-mode",
    title: "4. Guest Mode",
    blocks: [
      {
        type: "paragraph",
        text: "Guest mode stores resume data on your device (for example, in browser storage). Guest data is not backed up on our servers and may be lost if you clear site data, use a different browser or device, or exceed local limits enforced in the client.",
      },
      {
        type: "paragraph",
        text: "Creating an account may allow you to migrate or recreate content, but we do not guarantee recovery of guest-only data after it is deleted locally.",
      },
    ],
  },
  {
    id: "acceptable-use",
    title: "5. Acceptable Use",
    blocks: [
      {
        type: "paragraph",
        text: "You agree to use the Service lawfully and in good faith. You must not:",
      },
      {
        type: "list",
        items: [
          "Upload or publish content that is unlawful, fraudulent, defamatory, harassing, hateful, or infringing.",
          "Attempt to gain unauthorized access to the Service, other accounts, or our infrastructure.",
          "Probe, scan, or test vulnerabilities or circumvent security or rate limits.",
          "Use automated means to scrape or overload the Service except as allowed by robots rules and applicable law.",
          "Reverse engineer or misuse the Service to build a competing product using our proprietary materials.",
          "Misrepresent your identity or submit resume content you do not have the right to use.",
        ],
      },
    ],
  },
  {
    id: "your-content",
    title: "6. Your Content and License to Us",
    blocks: [
      {
        type: "paragraph",
        text: 'You retain ownership of resume text, images, and other content you submit ("Your Content"). You represent that you have the rights needed to submit Your Content and to grant the licenses below.',
      },
      {
        type: "paragraph",
        text: "To operate the Service, you grant us a non-exclusive, worldwide license to host, store, process, display, and transmit Your Content solely to provide and improve the Service, enforce these Terms, and comply with law. This license ends when Your Content is deleted from our systems, except for reasonable backup retention and logs retained for security or legal compliance.",
      },
      {
        type: "paragraph",
        text: "Profile photos you upload may be stored in cloud object storage with URLs suitable for embedding in resumes. Do not upload sensitive personal data of third parties without permission.",
      },
    ],
  },
  {
    id: "intellectual-property",
    title: "7. Our Intellectual Property",
    blocks: [
      {
        type: "paragraph",
        text: "The Service, including our branding, website design, template layouts, software, and documentation (excluding Your Content), is owned by us or our licensors and protected by intellectual property laws.",
      },
      {
        type: "paragraph",
        text: "We grant you a limited, revocable, non-transferable license to use the Service for personal or internal professional resume creation. You may not copy, modify, distribute, or create derivative works of our proprietary materials except as allowed by these Terms or applicable law.",
      },
    ],
  },
  {
    id: "third-party-services",
    title: "8. Third-Party Services",
    blocks: [
      {
        type: "paragraph",
        text: "The Service relies on third-party providers such as Supabase (authentication and data hosting), optional analytics, and optional email delivery through Resend. Your use of OAuth sign-in is also subject to the relevant provider's terms and privacy practices.",
      },
      {
        type: "paragraph",
        text: "We are not responsible for third-party services outside our control. Links to external sites are provided for convenience and do not constitute endorsement.",
      },
    ],
  },
  {
    id: "disclaimers",
    title: "9. Disclaimers",
    blocks: [
      {
        type: "paragraph",
        text: 'THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.',
      },
      {
        type: "paragraph",
        text: "We do not guarantee that resumes created with the Service will result in interviews or employment, that templates meet every employer or ATS requirement, or that the Service will be uninterrupted or error-free.",
      },
    ],
  },
  {
    id: "limitation-of-liability",
    title: "10. Limitation of Liability",
    blocks: [
      {
        type: "paragraph",
        text: "To the fullest extent permitted by law, we and our affiliates, officers, employees, and suppliers will not be liable for any indirect, incidental, special, consequential, or punitive damages, or for loss of profits, data, goodwill, or business opportunities arising from your use of the Service.",
      },
      {
        type: "paragraph",
        text: "Our total liability for claims relating to the Service is limited to the greater of (a) the amount you paid us for the Service in the twelve months before the claim (which is zero for the free Service) or (b) one hundred U.S. dollars (USD $100), unless applicable law requires otherwise.",
      },
    ],
  },
  {
    id: "termination",
    title: "11. Termination",
    blocks: [
      {
        type: "paragraph",
        text: "You may stop using the Service at any time. We may suspend or terminate access if we reasonably believe you violated these Terms, pose a security risk, or where required by law.",
      },
      {
        type: "paragraph",
        text: "Upon termination, your right to use the Service ends. Provisions that by nature should survive (including disclaimers, limitations of liability, and intellectual property) will survive.",
      },
    ],
  },
  {
    id: "changes",
    title: "12. Changes to These Terms",
    blocks: [
      {
        type: "paragraph",
        text: 'We may update these Terms from time to time. We will post the revised Terms on this page and update the "Last updated" date. Material changes may be communicated through reasonable means where appropriate.',
      },
      {
        type: "paragraph",
        text: "Continued use after changes become effective constitutes acceptance of the revised Terms. If you do not agree, stop using the Service.",
      },
    ],
  },
  {
    id: "contact",
    title: "13. Contact",
    blocks: [
      {
        type: "paragraph",
        text: "For questions about these Terms or the Service, contact:",
      },
    ],
  },
];

export function termsOfUseTocItems(): { id: string; title: string }[] {
  return legalDocumentTocItems(TERMS_OF_USE_SECTIONS);
}