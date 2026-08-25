import Link from "next/link";

import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-muted px-6 py-(--space-lg) lg:py-(--space-xl)">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {site.copyrightYear} {site.name}
        </p>
        <p className="flex flex-wrap gap-x-6 gap-y-2">
          <a
            href={`mailto:${site.contactEmail}`}
            className="cursor-pointer text-foreground transition-colors duration-200 hover:text-primary"
          >
            {site.contactEmail}
          </a>
          <Link
            href={site.privacyHref}
            className="cursor-pointer text-foreground transition-colors duration-200 hover:text-primary"
          >
            Privacy
          </Link>
        </p>
      </div>
    </footer>
  );
}
