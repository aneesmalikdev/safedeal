import type { Metadata } from "next";
import Link from "next/link";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `Privacy information for ${site.name}.`,
};

export default function PrivacyPage() {
  return (
    <main id="main" className="mx-auto max-w-2xl px-6 py-(--space-2xl)">
      <p className="text-sm">
        <Link
          href="/"
          className="cursor-pointer font-medium text-primary transition-colors duration-200 hover:text-accent"
        >
          Back to home
        </Link>
      </p>
      <h1 className="mt-8 text-3xl font-semibold tracking-[-0.02em] text-foreground">
        Privacy
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-foreground">
        This page is a placeholder pending legal review. {site.name} will
        publish a full privacy policy before the beta opens. Waitlist emails are
        used only to contact you about early access.
      </p>
      <p className="mt-4 text-base text-muted-foreground">
        Questions:{" "}
        <a
          href={`mailto:${site.contactEmail}`}
          className="cursor-pointer text-foreground underline decoration-border underline-offset-4 transition-colors duration-200 hover:text-primary"
        >
          {site.contactEmail}
        </a>
      </p>
    </main>
  );
}
