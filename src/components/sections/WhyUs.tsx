/**
 * "Why Nate Smith" — four value cards on a black band, each with a big orange
 * initial, a short title, and one sentence.
 */
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { values } from "@/lib/content";

export default function WhyUs() {
  return (
    <section className="bg-ink-900 py-[clamp(64px,10vw,120px)]">
      <div className="container-site">
        <SectionHeading
          eyebrow="— Why Nate Smith"
          heading="Built On {{Quality}}"
          intro="Four things you can count on with every car, truck, and boat we touch."
          tone="light"
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-card bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 90}>
              <div className="flex h-full flex-col bg-ink-900 p-8">
                <span className="font-display text-6xl leading-none text-brand-orange">
                  {v.initial}
                </span>
                <h3 className="mt-4 text-2xl tracking-[0.02em] text-white">
                  {v.title}
                </h3>
                <p className="mt-3 font-body text-[15px] leading-relaxed text-line">
                  {v.blurb}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
