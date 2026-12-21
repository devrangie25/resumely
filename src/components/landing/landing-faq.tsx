"use client";

import Link from "next/link";

import { LandingSectionHeader } from "@/components/landing/landing-section-header";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { GUEST_RESUME_LIMIT, GUEST_TTL_DAYS } from "@/lib/guest/config";

const FAQ_ITEMS = [
  {
    id: "free",
    question: "Is Resumely free?",
    answer:
      "Yes. Resumely is a free resume builder — there are no subscriptions or in-app purchases.",
  },
  {
    id: "account",
    question: "Do I need an account?",
    answer:
      "No. You can build, edit, preview, and download PDFs in guest mode on this device. Create a free account when you want cloud backup and access from other devices.",
  },
  {
    id: "pdf",
    question: "Can I download my resume as a PDF?",
    answer:
      "Yes. From preview, download a text-based PDF suitable for applications and printing.",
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
    answer: `Guest resumes are stored locally on your device (IndexedDB) — not on Resumely servers. You can keep up to ${GUEST_RESUME_LIMIT} resumes; activity is retained for ${GUEST_TTL_DAYS} days on that device.`,
  },
  {
    id: "devices",
    question: "Can I access resumes across devices?",
    answer:
      "Guest mode is limited to the browser where you created the resume. Register for a free account to sync resumes across devices.",
  },
  {
    id: "templates",
    question: "Can I use different templates?",
    answer:
      "Yes. Switch between Classic, Modern, and Minimal families and their variants in the editor, then preview and export with your content intact.",
  },
] as const;

export function LandingFaq() {
  return (
    <section className="border-t">
      <div className="mx-auto w-full max-w-3xl px-4 py-20 sm:py-24">
        <ScrollReveal>
          <LandingSectionHeader
            eyebrow="FAQ"
            title="Common questions"
            description="Quick answers about pricing, guest mode, PDFs, and templates."
            align="center"
          />
        </ScrollReveal>
        <ScrollReveal delay={80} className="mt-10">
          <Accordion>
            {FAQ_ITEMS.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>
                  <p>{item.answer}</p>
                  {item.id === "account" ? (
                    <p className="mt-3">
                      <Link href="/register" className="text-primary hover:underline">
                        Create a free account
                      </Link>{" "}
                      or{" "}
                      <Link href="/guest" className="text-primary hover:underline">
                        continue as guest
                      </Link>
                      .
                    </p>
                  ) : null}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </div>
    </section>
  );
}