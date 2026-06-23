import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { business, pricing } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Detailing packages, ceramic coatings, and window tinting pricing for Nate Smith Auto Detailing in Whitinsville, MA.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="— Pricing"
        title="Simple, Honest {{Pricing}}"
        subtitle="Packages for cars, trucks, and boats. Final pricing depends on vehicle size and condition — book online or call for an exact quote."
        crumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
      />

      {/* Placeholder-price disclaimer */}
      <div className="bg-mist">
        <div className="container-site py-4">
          <p className="font-body text-sm text-ink-700">
            <span className="font-semibold text-ink-900">Note:</span> prices below
            are sample placeholders for layout — confirm real pricing with the
            shop before launch.
          </p>
        </div>
      </div>

      {pricing.map((category, ci) => (
        <section
          key={category.id}
          id={category.id}
          className={`scroll-mt-24 py-[clamp(56px,9vw,104px)] ${
            ci % 2 === 1 ? "bg-mist" : "bg-white"
          }`}
        >
          <div className="container-site">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">{category.eyebrow}</p>
              <h2 className="mt-3 font-display text-[clamp(34px,5vw,60px)] leading-[1] text-ink-900">
                {category.title}
              </h2>
              <p className="mt-4 font-body text-lg text-ink-700">
                {category.intro}
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {category.tiers.map((tier, ti) => {
                const featured = tier.featured;
                return (
                  <Reveal key={tier.name} delay={ti * 90}>
                    <div
                      className={`relative flex h-full flex-col rounded-card p-8 transition-transform hover:-translate-y-1 ${
                        featured
                          ? "bg-ink-900 text-white shadow-[0_20px_50px_rgba(0,0,0,0.25)] ring-2 ring-brand-orange"
                          : "bg-white text-ink-900 shadow-[0_6px_24px_rgba(0,0,0,0.10)]"
                      }`}
                    >
                      {featured && (
                        <span className="absolute -top-3 left-8 rounded-pill bg-brand-orange px-4 py-1 font-body text-xs font-semibold uppercase tracking-[0.14em] text-white">
                          Most Popular
                        </span>
                      )}
                      <h3 className="text-3xl tracking-[0.02em]">{tier.name}</h3>
                      <p
                        className={`mt-1 font-body text-sm ${
                          featured ? "text-line" : "text-ink-700"
                        }`}
                      >
                        {tier.description}
                      </p>

                      <div className="mt-6 flex items-end gap-2">
                        {tier.unit && (
                          <span
                            className={`mb-1 font-body text-xs font-semibold uppercase tracking-[0.14em] ${
                              featured ? "text-brand-orange" : "text-brand-orange"
                            }`}
                          >
                            {tier.unit}
                          </span>
                        )}
                        <span className="font-display text-5xl leading-none">
                          {tier.price}
                        </span>
                      </div>

                      <ul className="mt-6 flex-1 space-y-3">
                        {tier.features.map((f) => (
                          <li
                            key={f}
                            className={`flex items-start gap-3 font-body text-[15px] ${
                              featured ? "text-line" : "text-ink-700"
                            }`}
                          >
                            <svg
                              viewBox="0 0 24 24"
                              className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              aria-hidden="true"
                            >
                              <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            {f}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-8">
                        <Button
                          href={business.bookingUrl}
                          variant={featured ? "accent" : "primary"}
                          className="w-full"
                        >
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <p className="container-site pb-12 pt-4 font-body text-xs text-ink-700">
        * Warranty terms vary by film and coating — ask for details. Prices
        exclude tax. Heavily soiled vehicles may require additional time.
      </p>

      <CtaBand
        eyebrow="— Not sure what you need?"
        heading="Let's Get Your Ride {{Booked}}"
        subtext="Tell us about your vehicle and we'll recommend the right package."
        showPhone
        layout="center"
      />
    </>
  );
}
