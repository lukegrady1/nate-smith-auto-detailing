import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryGrid from "@/components/GalleryGrid";
import CtaBand from "@/components/sections/CtaBand";
import Results from "@/components/sections/Results";
import { gallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "See completed auto detailing, ceramic coating, and window tint work from Nate Smith Auto Detailing in Whitinsville, MA.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="— Our work"
        title="The {{Gallery}}"
        subtitle="Real results across cars, trucks, and boats — detailing, ceramic coatings, and window tinting. Tap any image to view it larger."
        crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />

      <section className="py-[clamp(56px,9vw,104px)]">
        <div className="container-site">
          <GalleryGrid items={gallery} />
        </div>
      </section>

      <Results count={3} />

      <CtaBand
        eyebrow="— Like what you see?"
        heading="Your Vehicle Could Be {{Next}}"
        subtext="Book your detail, coating, or tint today."
        showPhone
        layout="center"
      />
    </>
  );
}
