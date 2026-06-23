import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import About from "@/components/sections/About";
import WhyUs from "@/components/sections/WhyUs";
import HowItWorks from "@/components/sections/HowItWorks";
import LocationContact from "@/components/sections/LocationContact";
import BadgeMarquee from "@/components/BadgeMarquee";
import CtaBand from "@/components/sections/CtaBand";
import { badges } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Nate Smith Auto Detailing is a Whitinsville, MA shop specializing in premium detailing, ceramic coatings, and window tinting for cars, trucks, and boats.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="— About"
        title="Premium Care, {{Done Locally}}"
        subtitle="Detailing, ceramic coatings, and window tinting for cars, trucks, and boats in Whitinsville, MA — where quality and customer satisfaction come first."
        crumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <About />
      <BadgeMarquee items={badges} variant="light" />
      <WhyUs />
      <HowItWorks />
      <LocationContact />

      <CtaBand
        eyebrow="— Ready for a fresh detail?"
        heading="Book Your {{Detail}} Today"
        subtext="Quality and customer satisfaction come first, every time."
        showPhone
        layout="center"
      />
    </>
  );
}
