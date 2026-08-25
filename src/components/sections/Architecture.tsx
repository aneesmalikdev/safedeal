import Image from "next/image";

import { AgentIcon } from "@/components/ui/AgentIcon";
import { site } from "@/lib/site";

export function Architecture() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="architecture-heading"
      className="bg-muted px-6 py-(--space-2xl) lg:py-(--space-3xl)"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="architecture-heading"
            className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-balance text-foreground"
          >
            {site.architecture.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground">
            {site.architecture.intro}
          </p>
        </div>

        <figure className="mt-12 rounded-lg border border-border bg-card p-4 shadow-sm sm:p-8">
          <Image
            src="/flowchart.png"
            alt={site.architecture.figureAlt}
            width={1693}
            height={929}
            sizes="(min-width: 1024px) 72rem, 100vw"
            className="h-auto w-full max-w-full"
          />
          <figcaption className="mt-4 text-center text-sm text-muted-foreground">
            {site.architecture.figureCaption}
          </figcaption>
        </figure>

        <div className="mt-16 flex flex-col gap-12">
          {site.architecture.phases.map((phase) => (
            <div key={phase.label}>
              <h3 className="text-sm font-medium tracking-[0.04em] text-secondary uppercase">
                {phase.label}
              </h3>
              <ul className="mt-4 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
                {phase.agents.map((agent) => (
                  <li
                    key={agent.title}
                    className="rounded-lg border border-border bg-card p-8 shadow-sm"
                  >
                    <AgentIcon name={agent.icon} />
                    <h4 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-card-foreground">
                      {agent.title}
                    </h4>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                      {agent.body}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-border bg-card p-8 shadow-sm md:p-10">
          <div className="flex items-start gap-4">
            <span className="mt-0.5 text-primary">
              <AgentIcon name="book" />
            </span>
            <div className="min-w-0">
              <h3 className="text-xl font-semibold tracking-[-0.01em] text-card-foreground">
                {site.architecture.playbook.heading}
              </h3>
              <p className="mt-3 max-w-3xl text-lg leading-relaxed text-foreground">
                {site.architecture.playbook.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
