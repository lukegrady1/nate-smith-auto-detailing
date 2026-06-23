/**
 * "See the Transformation" — before/after sliders on a light-gray band.
 * Shows two by default; pass `count` to control how many.
 */
import SectionHeading from "@/components/SectionHeading";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Reveal from "@/components/Reveal";
import { beforeAfters } from "@/lib/content";

interface ResultsProps {
  count?: number;
}

export default function Results({ count = 2 }: ResultsProps) {
  const items = beforeAfters.slice(0, count);
  return (
    <section className="bg-mist py-[clamp(64px,10vw,120px)]">
      <div className="container-site">
        <SectionHeading
          eyebrow="— Results"
          heading="See the {{Transformation}}"
          intro="Drag the handle to reveal the difference. Dull and dirty on one side, protected and glossy on the other."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.label} delay={i * 120}>
              <BeforeAfterSlider item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
