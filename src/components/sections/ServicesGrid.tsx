/**
 * "Everything Your Vehicle Needs — Done Right" — positioning statement + the
 * full grid of service cards. Anchored at #services for the nav jump.
 */
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/content";

export default function ServicesGrid() {
  return (
    <section id="services" className="scroll-mt-24 py-[clamp(64px,10vw,120px)]">
      <div className="container-site">
        <SectionHeading
          eyebrow="— What we do"
          heading="Everything Your Vehicle Needs — {{Done Right}}"
          intro="At Nate Smith Auto Detailing we transform your car, truck, or boat — restoring and protecting inside and out so it looks brand new, where quality and customer satisfaction come first."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 90}>
              <ServiceCard {...s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
