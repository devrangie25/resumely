import Link from "next/link";

import { getLegalEntityName, getPrivacyContactEmail } from "@/lib/legal/contact";
import { getSiteUrl } from "@/lib/seo/site";

export function TermsContactDetails() {
  const email = getPrivacyContactEmail();
  const entity = getLegalEntityName();
  const siteUrl = getSiteUrl();

  return (
    <div className="rounded-xl border border-border/80 bg-muted/30 p-5 text-sm leading-6">
      {entity ? (
        <p className="font-medium text-foreground">{entity}</p>
      ) : (
        <p className="font-medium text-foreground">Resumely</p>
      )}
      <p className="mt-2 text-muted-foreground">
        Service website:{" "}
        <Link
          href="/"
          className="font-medium text-foreground underline decoration-border underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {siteUrl}
        </Link>
      </p>
      <p className="mt-2 text-muted-foreground">
        Privacy Policy:{" "}
        <Link
          href="/privacy"
          className="font-medium text-foreground underline decoration-border underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {siteUrl}/privacy
        </Link>
      </p>
      {email ? (
        <p className="mt-2 text-muted-foreground">
          Terms inquiries:{" "}
          <a
            href={`mailto:${email}`}
            className="font-medium text-foreground underline decoration-border underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {email}
          </a>
        </p>
      ) : (
        <p className="mt-2 text-muted-foreground">
          Terms inquiries: contact the operator of this Resumely deployment
          using the legal contact email published for your environment.
        </p>
      )}
    </div>
  );
}