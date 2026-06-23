/**
 * Location / contact — address, click-to-call, hours, Book Now, plus a stylized
 * map placeholder. Address + hours are PLACEHOLDERS for the client to confirm.
 */
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { business } from "@/lib/content";

export default function LocationContact() {
  return (
    <section className="bg-mist py-[clamp(64px,10vw,120px)]">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="— Find us"
            heading="Detailing in {{Whitinsville, MA}}"
          />
          <Reveal delay={120}>
            <dl className="mt-8 space-y-5">
              <div>
                <dt className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">
                  Location
                </dt>
                <dd className="mt-1 font-display text-2xl tracking-[0.03em] text-ink-900">
                  {business.addressLine}
                </dd>
              </div>
              <div>
                <dt className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">
                  Call us
                </dt>
                <dd className="mt-1">
                  <a
                    href={business.phoneHref}
                    className="font-display text-2xl tracking-[0.03em] text-ink-900 transition-colors hover:text-brand-orange"
                  >
                    {business.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">
                  Hours
                </dt>
                <dd className="mt-1 font-body text-ink-700">{business.hours}</dd>
              </div>
            </dl>
            <div className="mt-8">
              <Button href={business.bookingUrl} variant="accent">
                Book Now
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Google Maps embed */}
        <Reveal delay={100}>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card bg-ink-900 shadow-[0_10px_40px_rgba(0,0,0,0.18)]">
            <iframe
              title={`Map to ${business.name} in ${business.city}`}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2959.977718977765!2d-71.670683!3d42.107948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2939ff5f7836a6fb%3A0x755c790ad41ab493!2sNate%20Smith%20Auto%20Detailing!5e0!3m2!1sen!2sus!4v1782243051374!5m2!1sen!2sus"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
