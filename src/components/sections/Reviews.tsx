/**
 * "What Customers Say" — three testimonial cards with orange stars.
 * NOTE: reviews in content.ts are PLACEHOLDERS for the client to replace.
 */
import SectionHeading from "@/components/SectionHeading";
import StarRating from "@/components/StarRating";
import Reveal from "@/components/Reveal";
import { reviews } from "@/lib/content";

export default function Reviews() {
  return (
    <section className="bg-mist py-[clamp(64px,10vw,120px)]">
      <div className="container-site">
        <SectionHeading
          eyebrow="— What customers say"
          heading="Trusted by {{Drivers}}"
          intro="Reviews shown are placeholders — we'll drop in real Google and Facebook reviews before launch."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal key={i} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-card bg-white p-7 shadow-[0_6px_24px_rgba(0,0,0,0.08)]">
                <StarRating rating={review.rating} />
                <blockquote className="mt-4 flex-1 font-body text-[15px] leading-relaxed text-ink-700">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <span className="block font-display text-xl tracking-[0.04em] text-ink-900">
                    {review.name}
                  </span>
                  <span className="font-body text-xs uppercase tracking-[0.14em] text-brand-orange">
                    {review.location}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
