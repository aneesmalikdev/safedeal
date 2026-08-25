"use client";

import { List, X } from "@phosphor-icons/react";
import { useEffect, useId, useState } from "react";

import { site } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function close() {
    setOpen(false);
  }

  return (
    <div className="shrink-0 lg:hidden">
      <button
        type="button"
        className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md text-foreground transition-colors duration-200 hover:bg-muted"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? (
          <X size={24} weight="regular" aria-hidden="true" />
        ) : (
          <List size={24} weight="regular" aria-hidden="true" />
        )}
      </button>
      {open ? (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full border-b border-border bg-background"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-6xl flex-col gap-1 px-6 py-4"
          >
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="cursor-pointer rounded-md px-3 py-3 text-base font-medium text-foreground transition-colors duration-200 hover:bg-muted"
                onClick={close}
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.waitlistHref}
              className="btn-primary mt-2 w-full"
              onClick={close}
            >
              {site.ctaShort}
            </a>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
