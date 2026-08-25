import Image from "next/image";
import Link from "next/link";

import { MobileNav } from "@/components/layout/MobileNav";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="relative">
        <div className="mx-auto flex h-(--header-height) max-w-6xl items-center justify-between px-6 lg:grid lg:grid-cols-3 lg:justify-normal">
          <Link
            href="/"
            className="relative block h-12 w-36 shrink-0 overflow-hidden cursor-pointer md:h-14 md:w-44"
          >
            <Image
              src="/logo.png"
              alt="SafeDeal AI"
              fill
              priority
              sizes="180px"
              className="object-contain object-left"
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center justify-center gap-8 lg:flex"
          >
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="cursor-pointer text-sm font-medium text-foreground transition-colors duration-200 hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center justify-end lg:flex">
            <a href={site.waitlistHref} className="btn-primary">
              {site.ctaShort}
            </a>
          </div>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
