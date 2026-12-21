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
import { HOME_FAQ_ITEMS } from "@/lib/seo/home-faq";

export function LandingFaq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t">
      <div className="mx-auto w-full max-w-3xl px-4 py-20 sm:py-24">
        <ScrollReveal>
          <LandingSectionHeader
            eyebrow="FAQ"
            title="Resume builder questions, answered"
            description="Pricing, guest mode, PDF download, templates, and ATS-friendly layouts."
            align="center"
          />
        </ScrollReveal>
        <ScrollReveal delay={80} className="mt-10">
          <Accordion>
            {HOME_FAQ_ITEMS.map((item) => (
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