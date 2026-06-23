/**
 * About / brand story — two columns: a shop photo with an orange "New Shop"
 * badge, and the warm local-business narrative.
 */
import Img from "@/components/Img";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { business } from "@/lib/content";

export default function About() {
  return (
    <section className="py-[clamp(64px,10vw,120px)]">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card bg-ink-900">
              <Img
                src="/img/about-shop.svg"
                alt="Nate Smith Auto Detailing's new shop"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <span className="absolute -bottom-4 -right-2 rotate-[-3deg] rounded-pill bg-brand-orange px-5 py-2 font-display text-xl tracking-[0.06em] text-white shadow-[0_8px_24px_rgba(255,69,0,0.4)]">
              New Shop Now Open
            </span>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="— About"
            heading="About {{Nate Smith}}"
          />
          <Reveal delay={120}>
            <p className="mt-5 font-body text-lg leading-relaxed text-ink-700">
              Locally based in {business.city}, we specialize in premium
              detailing, top-quality ceramic coatings, and expert window tinting
              for cars, trucks, and boats. Our process goes beyond the surface —
              restoring and protecting inside and out so your vehicle looks brand
              new.
            </p>
            <p className="mt-4 font-body text-lg leading-relaxed text-ink-700">
              We&apos;ve recently opened our new shop, and as always, quality and
              customer satisfaction come first.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={business.bookingUrl} variant="accent">
                Book Now
              </Button>
              <Button href="/about" variant="primary">
                Our Story
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
