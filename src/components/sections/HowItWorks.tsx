/**
 * "How It Works" — four numbered steps. Horizontal with a connecting dashed
 * line on desktop; stacked vertically on mobile.
 */
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { steps } from "@/lib/content";

export default function HowItWorks() {
  return (
    <section className="py-[clamp(64px,10vw,120px)]">
      <div className="container-site">
        <SectionHeading
          eyebrow="— Simple process"
          heading="How It {{Works}}"
          intro="From booking to driving away brand new — here's the whole thing in four steps."
        />

        <div className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* Connecting dashed line (desktop only) */}
          <div
            className="absolute left-0 right-0 top-7 hidden border-t-2 border-dashed border-line md:block"
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <Reveal key={step.n} delay={i * 110}>
              <div className="relative flex flex-col">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-orange font-display text-3xl text-white shadow-[0_6px_18px_rgba(255,69,0,0.35)]">
                  {step.n}
                </span>
                <h3 className="mt-5 text-2xl tracking-[0.02em] text-ink-900">
                  {step.title}
                </h3>
                <p className="mt-2 font-body text-[15px] leading-relaxed text-ink-700">
                  {step.blurb}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
