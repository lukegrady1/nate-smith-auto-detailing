/**
 * Full-bleed black hero with a CSS-only crossfading slideshow of work shots,
 * a darkening overlay so white type pops, condensed H1 with one orange accent
 * word, and the primary Book Now + secondary View Pricing CTAs.
 */
import Img from "@/components/Img";
import Button from "@/components/Button";
import { business } from "@/lib/content";

const slides = [
  { src: "/img/hero-1.svg", alt: "Freshly detailed car with a showroom shine" },
  { src: "/img/hero-2.svg", alt: "Ceramic-coated paint beading water" },
  { src: "/img/hero-3.svg", alt: "Sleek freshly tinted windows" },
];

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[88vh] items-center overflow-hidden bg-ink-850 pt-24 lg:pt-32">
      {/* Slideshow */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className="hero-slide absolute inset-0"
            style={{ animationDelay: `${i * 6}s` }}
          >
            <Img
              src={slide.src}
              alt=""
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
        {/* Darken + bottom fade for legibility */}
        <div className="absolute inset-0 bg-ink-900/65" />
        <div className="absolute inset-0 bg-linear-to-t from-ink-900 via-ink-900/30 to-ink-900/40" />
      </div>

      <div className="container-site py-20">
        <p className="eyebrow">— {business.city}</p>
        <h1 className="mt-4 max-w-4xl font-display text-white text-[clamp(48px,9vw,92px)] leading-[0.95] tracking-[0.01em]">
          Showroom Shine,{" "}
          <span className="text-brand-orange">Every Time.</span>
        </h1>
        <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-line">
          {business.tagline} for cars, trucks &amp; boats in {business.city}. We
          go beyond the surface so your ride looks brand new — and stays that way.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <Button href={business.bookingUrl} variant="accent">
            Book Now
          </Button>
          <Button href="/pricing" variant="ghost">
            View Pricing
          </Button>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 font-body text-sm text-line">
          {["Premium Detailing", "Ceramic Coatings", "Window Tinting"].map(
            (item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rotate-45 bg-brand-orange" />
                {item}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
