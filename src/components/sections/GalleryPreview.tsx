/**
 * Homepage gallery teaser: a responsive grid of recent work with a CTA through
 * to the full gallery page.
 */
import Img from "@/components/Img";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { gallery } from "@/lib/content";

export default function GalleryPreview() {
  const items = gallery.slice(0, 6);
  return (
    <section className="py-[clamp(64px,10vw,120px)]">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="— Our work"
            heading="The {{Gallery}}"
            intro="A look at recent details, coatings, and tint jobs across cars, trucks, and boats."
          />
          <Reveal delay={120} className="hidden sm:block">
            <Button href="/gallery" variant="primary">
              See Full Gallery
            </Button>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.src} delay={(i % 3) * 80}>
              <div className="group relative aspect-[3/2] w-full overflow-hidden rounded-card bg-ink-900">
                <Img
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <Button href="/gallery" variant="primary" className="w-full">
            See Full Gallery
          </Button>
        </div>
      </div>
    </section>
  );
}
