import { BenefitIcon } from "@/components/ui/BenefitIcon";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="bg-background px-6 py-(--space-2xl) lg:py-(--space-3xl)"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h1
            id="hero-heading"
            className="text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-[-0.03em] text-balance text-foreground"
          >
            {site.hero.hook}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-foreground">
            {site.hero.narrative}
          </p>
          <div className="mt-10 flex flex-col items-center gap-3">
            <a href={site.waitlistHref} className="btn-primary">
              {site.cta}
            </a>
            <p className="text-sm text-muted-foreground">{site.hero.urgency}</p>
          </div>
        </div>

        <ul className="mt-16 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3">
          {site.benefits.map((benefit) => (
            <li
              key={benefit.title}
              className="rounded-lg border border-border bg-card p-8 shadow-sm"
            >
              <BenefitIcon name={benefit.icon} />
              <h2 className="mt-4 text-xl font-semibold tracking-[-0.01em] text-card-foreground">
                {benefit.title}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                {benefit.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
