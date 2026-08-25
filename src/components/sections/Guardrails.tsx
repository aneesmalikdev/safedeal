import { TrustIcon } from "@/components/ui/TrustIcon";
import { WaitlistForm } from "@/components/ui/WaitlistForm";
import { site } from "@/lib/site";

export function Guardrails() {
  return (
    <section
      id="guardrails"
      aria-labelledby="guardrails-heading"
      className="bg-background px-6 py-(--space-2xl) lg:py-(--space-3xl)"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="guardrails-heading"
            className="text-[clamp(1.75rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-balance text-foreground"
          >
            {site.guardrails.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground">
            {site.guardrails.subhead}
          </p>
        </div>

        <ul className="mt-12 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2">
          {site.guardrails.cards.map((card) => (
            <li
              key={card.title}
              className="rounded-lg border border-border bg-card p-8 shadow-sm"
            >
              <TrustIcon name={card.icon} />
              <h3 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-card-foreground">
                {card.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {card.body}
              </p>
            </li>
          ))}
        </ul>

        <div
          id="waitlist"
          aria-labelledby="waitlist-heading"
          className="mx-auto mt-16 max-w-xl rounded-lg border border-border bg-card p-8 shadow-sm md:p-10"
        >
          <h3
            id="waitlist-heading"
            className="text-2xl font-semibold tracking-[-0.01em] text-foreground"
          >
            {site.waitlist.heading}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {site.waitlist.incentive}
          </p>
          <div className="mt-8">
            <WaitlistForm />
          </div>
        </div>
      </div>
    </section>
  );
}
