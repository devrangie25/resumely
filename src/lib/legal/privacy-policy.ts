export const PRIVACY_POLICY_LAST_UPDATED = "December 21, 2026";

export type PrivacyPolicyBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "subheading"; text: string };

export type PrivacyPolicySection = {
  id: string;
  title: string;
  blocks: PrivacyPolicyBlock[];
};

/**
 * Privacy policy text aligned with Resumely's current implementation.
 * Update this file when data practices or integrations change.
 */
export const PRIVACY_POLICY_SECTIONS: PrivacyPolicySection[] = [
  {
    id: "introduction",
    title: "1. Introduction and Scope",
    blocks: [
      {
        type: "paragraph",
        text: 'This Privacy Policy explains how Resumely ("we," "us," or "our") collects, uses, stores, shares, and protects personal information when you use our free online resume builder website and related services (collectively, the "Service").',
      },
      {
        type: "paragraph",
        text: "This policy applies to visitors who browse our marketing pages, users who build resumes in guest mode without signing in, and registered users who create an account. It describes practices based on how the Service is built today, including Supabase for authentication and cloud data, optional Google Analytics, and optional email delivery through Resend.",
      },
      {
        type: "paragraph",
        text: "By using the Service, you acknowledge that you have read this Privacy Policy. If you do not agree with our practices, please do not use the Service.",
      },
    ],
  },
  {
    id: "information-we-collect",
    title: "2. Information We Collect",
    blocks: [
      {
        type: "paragraph",
        text: "The information we process depends on how you use Resumely. We collect only what is needed to operate the Service, improve reliability, and honor your choices.",
      },
      { type: "subheading", text: "Account and authentication data" },
      {
        type: "list",
        items: [
          "Email address and password when you register with email and password.",
          "Display name (full name) provided at registration or supplied by an OAuth provider.",
          "Authentication session data managed through Supabase Auth, including identifiers needed to keep you signed in.",
          "Linked sign-in methods (email, Google, or GitHub) and provider metadata such as avatar URL when you use social login.",
        ],
      },
      { type: "subheading", text: "Profile information" },
      {
        type: "list",
        items: [
          "Contact and career details you save in your profile, such as name, headline, email, phone, location, website, LinkedIn, and GitHub URLs.",
          "Resume section content stored on your profile (summary, experience, education, skills, projects, certifications, languages, awards, and references) that can be applied when you create new resumes.",
        ],
      },
      { type: "subheading", text: "Resume data" },
      {
        type: "list",
        items: [
          "Resume titles, template selections, and structured resume content you enter in the editor (personal details, employment history, education, skills, and other sections supported by the builder).",
          "Profile photos you upload for resumes, stored in Supabase Storage when you are signed in.",
          "PDF files generated in your browser when you download or preview a resume; PDF bytes are not automatically uploaded to our servers unless you choose to email a resume (see below).",
        ],
      },
      { type: "subheading", text: "Guest (non-account) usage" },
      {
        type: "list",
        items: [
          "Guest resumes, photos, and related edits stored locally in your browser using IndexedDB (Dexie.js), not on our servers.",
          "A random guest identifier and activity timestamps in browser local storage to manage guest sessions and resume limits on your device.",
          "Optional session storage flags (for example, dismissing an account prompt banner).",
        ],
      },
      { type: "subheading", text: "Usage and activity records" },
      {
        type: "list",
        items: [
          "Resume activity events for signed-in users (such as created, duplicated, deleted, downloaded, or emailed), stored in our database with your user ID and optional metadata (for example, the recipient email address when you email a PDF).",
          "Aggregated public statistics (such as total user and resume counts) derived from database aggregates; these do not expose individual resume content on the public website.",
        ],
      },
      { type: "subheading", text: "Technical and analytics data" },
      {
        type: "list",
        items: [
          "Server and application logs from our hosting environment, which may include IP address, browser type, requested URLs, and timestamps.",
          "When optional website analytics is enabled, page paths and labeled interaction events (such as page views and specific call-to-action clicks) may be sent to Google Analytics; our integration does not include resume content in those events.",
          "Typographical fonts are served as part of the application build (via Next.js font optimization) rather than as resume data you enter.",
        ],
      },
    ],
  },
  {
    id: "how-we-use",
    title: "3. How We Use Your Information",
    blocks: [
      {
        type: "paragraph",
        text: "We use personal information for the following purposes:",
      },
      {
        type: "list",
        items: [
          "Provide the Service: create and manage your account, authenticate you, save and sync resumes and profile data, render previews, and enable downloads.",
          "Guest mode: keep local drafts on your device within product limits (such as the maximum number of guest resumes and inactivity period).",
          "Communications you request: send resume PDFs by email when email delivery is configured and you submit a send request.",
          "Security and abuse prevention: enforce access controls, session protection, and Row Level Security in our database.",
          "Operations and improvement: understand feature usage through aggregated events and optional analytics; maintain and troubleshoot the Service.",
          "Legal compliance: respond to lawful requests and protect our rights, users, and the integrity of the Service.",
        ],
      },
      {
        type: "paragraph",
        text: "We do not sell your personal information. The Service, as implemented today, does not include features that send your resume content to third-party artificial intelligence or model-training services.",
      },
    ],
  },
  {
    id: "registration-and-oauth",
    title: "4. Account Registration and Social Authentication",
    blocks: [
      {
        type: "paragraph",
        text: "You may create an account with an email address and password, or sign in with Google or GitHub through Supabase OAuth. When you use social login, the OAuth provider authenticates you and shares certain profile elements with us according to that provider's policies and the permissions you grant.",
      },
      {
        type: "paragraph",
        text: "Typically, Google or GitHub may provide your email address, display name, username, and profile image URL. We store applicable fields in Supabase Auth and may copy non-empty values into your Resumely profile when profile fields are still empty, without overwriting details you have already edited.",
      },
      {
        type: "paragraph",
        text: "You can link additional OAuth providers while signed in where the product supports it. OAuth tokens and primary credential validation are handled by Supabase and the identity provider; we do not receive your Google or GitHub password.",
      },
      {
        type: "paragraph",
        text: "Email verification and password reset flows are handled through Supabase Auth. Passwords are not stored in plain text in application code we maintain.",
      },
    ],
  },
  {
    id: "resume-data-storage",
    title: "5. Resume Data and Document Storage",
    blocks: [
      {
        type: "paragraph",
        text: "Signed-in users: resume documents and profile data are stored in Supabase (PostgreSQL). Access is restricted so authenticated users can read and update only their own rows under Row Level Security policies.",
      },
      {
        type: "paragraph",
        text: "Resume photos you upload are stored in the resume-photos storage bucket, with object paths tied to your user ID. Objects in this bucket are configured for public read access via their URLs, which means anyone with the link could view a photo. Only upload images you are comfortable including on a resume.",
      },
      {
        type: "paragraph",
        text: "PDF generation uses client-side libraries in your browser (html-to-image and jsPDF). Downloading a PDF does not by itself upload the file to our servers.",
      },
      {
        type: "paragraph",
        text: 'If you use "email resume," you submit the recipient address and a base64-encoded PDF to our server; we send the message through Resend when outbound email is enabled. The message includes the PDF attachment and minimal HTML body text. Resend processes the recipient address and attachment under its own terms and privacy policy.',
      },
      {
        type: "paragraph",
        text: "Guest users: resume content and guest photos remain on your device in IndexedDB unless you create an account and import guest resumes into your account.",
      },
    ],
  },
  {
    id: "local-storage",
    title: "6. Local Storage and Browser Technologies",
    blocks: [
      {
        type: "paragraph",
        text: "Resumely uses browser storage technologies for essential and product-specific features:",
      },
      {
        type: "list",
        items: [
          "IndexedDB (database name resumely-guest): stores guest resume records and photo blobs on your device.",
          "localStorage: stores a guest identifier, last activity time, and last active guest resume ID; keys use the resumely.* prefix.",
          "sessionStorage: may store short-lived UI preferences such as dismissing the guest account banner.",
        ],
      },
      {
        type: "paragraph",
        text: "Guest data is subject to a time-to-live based on inactivity (currently 30 days of inactivity as implemented in the product). Clearing site data in your browser removes local guest resumes and identifiers.",
      },
      {
        type: "paragraph",
        text: "The application UI is configured to use a fixed light theme; we do not rely on a theme preference cookie for core functionality.",
      },
    ],
  },
  {
    id: "cookies",
    title: "7. Cookies and Tracking Technologies",
    blocks: [
      {
        type: "paragraph",
        text: "We use cookies and similar technologies primarily to maintain authentication sessions. Supabase Auth, through our Next.js integration, sets cookies needed to refresh and validate your session on the server.",
      },
      {
        type: "paragraph",
        text: "When optional analytics is enabled, Google Analytics may set cookies or use similar identifiers to measure traffic and events on pages you visit while using the Service, including after you sign in. Google documents its own data practices for Analytics users.",
      },
      {
        type: "paragraph",
        text: "You can control cookies through your browser settings. Blocking authentication cookies will prevent signed-in features from working. Browser \"Do Not Track\" signals are not uniformly honored across the industry; we treat optional analytics according to whether analytics is enabled in deployment configuration.",
      },
    ],
  },
  {
    id: "third-parties",
    title: "8. Third-Party Services and Data Sharing",
    blocks: [
      {
        type: "paragraph",
        text: "We use service providers that process data on our behalf to run Resumely. They are authorized to use data only as needed to provide their services to us:",
      },
      {
        type: "list",
        items: [
          "Supabase: authentication, PostgreSQL database, and file storage for accounts, resumes, profiles, events, and photos.",
          "Google (OAuth and, when enabled, Google Analytics and Google Fonts): sign-in with Google, optional analytics, and web font delivery.",
          "GitHub (OAuth): sign-in with GitHub.",
          "Resend (when outbound email is enabled): transactional email to deliver resume PDFs you request, including recipient addresses and PDF attachments.",
        ],
      },
      {
        type: "paragraph",
        text: "Each provider has its own privacy policy governing its processing. OAuth sign-in is also subject to the provider's terms.",
      },
      {
        type: "paragraph",
        text: "Authorized superadministrators can access aggregated usage dashboards and a directory of registered users (profile fields such as name and email) to operate the Service. This access is enforced in application code and database policies and is not available to regular users.",
      },
      {
        type: "paragraph",
        text: "We may disclose information if required by law, court order, or governmental request, or when we believe disclosure is necessary to protect safety, rights, or property.",
      },
    ],
  },
  {
    id: "retention-deletion",
    title: "9. Data Retention and Deletion",
    blocks: [
      {
        type: "paragraph",
        text: "We retain account, profile, and resume data while your account exists and as needed to provide the Service. You can delete individual resumes from your dashboard; deletion removes the resume record associated with your account.",
      },
      {
        type: "paragraph",
        text: "You can update or remove profile and resume content through the profile and resume editors. Deleting a resume removes the resume row but may not delete associated profile photo files in storage unless you remove the photo separately; uploaded photos use predictable paths under your user ID and may remain publicly accessible by URL until removed. Activity event rows for your account (including downloads, emails, and deletions) are retained with your user ID; when you delete a resume, linked event rows may clear the resume foreign key but can retain metadata such as the deleted resume identifier or recipient email for emails you sent.",
      },
      {
        type: "paragraph",
        text: "Guest data on your device persists until you clear browser storage, exceed the guest inactivity period, or remove it through product actions. Importing guest resumes into an account copies relevant content to our cloud database.",
      },
      {
        type: "paragraph",
        text: "The Service does not currently offer a self-service \"delete my account\" control in the application UI. You may request account deletion by contacting us at the privacy address in the Contact Information section. The Resumely operator verifies requests and responds within timeframes required by applicable law. When an auth user is deleted at the infrastructure level, related profile, resume, and activity event rows are designed to cascade delete in our database schema, but files in resume photo storage may not be removed automatically and can remain publicly reachable by URL until separately deleted.",
      },
      {
        type: "paragraph",
        text: "Server logs and analytics data are retained according to our hosting and analytics providers' default retention periods unless we configure shorter periods.",
      },
    ],
  },
  {
    id: "security",
    title: "10. Data Security",
    blocks: [
      {
        type: "paragraph",
        text: "We implement technical and organizational measures appropriate to a web application handling personal and resume data, including server-side authentication checks for mutations and database Row Level Security so users access only their own records. Production deployments should be served over HTTPS; transport security also depends on your browser and network.",
      },
      {
        type: "paragraph",
        text: "Secrets such as email API keys and superadmin configuration are kept in server environment variables, not exposed to browsers. Client-side code does not replace server authorization.",
      },
      {
        type: "paragraph",
        text: "No method of transmission or storage is completely secure. We cannot guarantee absolute security. You are responsible for maintaining the confidentiality of your password and for activity on your account.",
      },
    ],
  },
  {
    id: "your-rights",
    title: "11. User Privacy Rights",
    blocks: [
      {
        type: "paragraph",
        text: "Depending on your location, you may have rights regarding your personal information. These may include rights to access, correct, delete, restrict or object to certain processing, data portability, and withdraw consent where processing is consent-based.",
      },
      { type: "subheading", text: "Philippines (Data Privacy Act of 2012 – RA 10173)" },
      {
        type: "paragraph",
        text: "If you are in the Philippines, you may have rights under the Data Privacy Act, including to be informed, to object, to access, to correct, and to erasure or blocking of inaccurate or unlawfully obtained personal data, subject to applicable law and exceptions.",
      },
      { type: "subheading", text: "European Economic Area, United Kingdom, and similar regimes" },
      {
        type: "paragraph",
        text: "If GDPR or similar laws apply to you, you may have additional rights including to lodge a complaint with a supervisory authority. Our lawful bases for processing typically include performance of a contract (providing the Service you request), legitimate interests (security, analytics where enabled, and product improvement), and consent where required (for example, optional analytics or marketing if we add it in the future).",
      },
      {
        type: "paragraph",
        text: "To exercise rights, contact us using the details in the Contact Information section. We may need to verify your identity before fulfilling a request. We will respond within timeframes required by applicable law where those laws apply to our processing.",
      },
      {
        type: "paragraph",
        text: "You can access and correct much of your information directly in the Service through your profile and resume editors.",
      },
    ],
  },
  {
    id: "international-transfers",
    title: "12. International Data Transfers",
    blocks: [
      {
        type: "paragraph",
        text: "Resumely may be accessed globally. Your information may be processed in the Philippines (where the service may be operated) and in other countries where our infrastructure and service providers host or process data (for example, where Supabase, Google, GitHub, or Resend maintain facilities).",
      },
      {
        type: "paragraph",
        text: "Cross-border transfers may be subject to different privacy laws than your home jurisdiction. Where applicable law requires safeguards for international transfers, we rely on mechanisms made available by our providers or required contract terms. Details appear in those providers' documentation.",
      },
    ],
  },
  {
    id: "children",
    title: "13. Children's Privacy",
    blocks: [
      {
        type: "paragraph",
        text: "The Service is intended for job seekers and adults managing their careers. It is not directed to children under 13 years of age (or the minimum age required in your jurisdiction). We do not knowingly collect personal information from children. If you believe a child has provided us personal information, please contact us and we will take steps to delete such information where appropriate.",
      },
    ],
  },
  {
    id: "changes",
    title: "14. Changes to This Privacy Policy",
    blocks: [
      {
        type: "paragraph",
        text: 'We may update this Privacy Policy from time to time. We will post the revised policy on this page and update the "Last updated" date. Material changes may also be highlighted on the website or communicated through other reasonable means where appropriate.',
      },
      {
        type: "paragraph",
        text: "If you do not agree with a revised policy, you should stop using the Service and contact us with questions. Material changes will be effective from the date posted unless otherwise stated.",
      },
    ],
  },
  {
    id: "contact",
    title: "15. Contact Information",
    blocks: [
      {
        type: "paragraph",
        text: "For privacy questions, requests to exercise your rights, or concerns about this policy, contact:",
      },
    ],
  },
];

export function privacyPolicyTocItems(): { id: string; title: string }[] {
  return PRIVACY_POLICY_SECTIONS.map(({ id, title }) => ({ id, title }));
}