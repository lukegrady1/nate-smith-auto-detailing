import Hero from "@/components/sections/Hero";
import ServicesTeaser from "@/components/sections/ServicesTeaser";
import BadgeMarquee from "@/components/BadgeMarquee";
import ServicesGrid from "@/components/sections/ServicesGrid";
import CtaBand from "@/components/sections/CtaBand";
import Results from "@/components/sections/Results";
import GalleryPreview from "@/components/sections/GalleryPreview";
import Reviews from "@/components/sections/Reviews";
import About from "@/components/sections/About";
import WhyUs from "@/components/sections/WhyUs";
import HowItWorks from "@/components/sections/HowItWorks";
import LocationContact from "@/components/sections/LocationContact";
import { badges } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesTeaser />
      <BadgeMarquee items={badges} variant="dark" />
      <ServicesGrid />

      <CtaBand
        eyebrow="— Ready when you are"
        heading="Your Best Detail Is One Click Away"
        subtext="Pick a service, choose a time, and we'll handle the rest."
      />

      <Results count={2} />
      <GalleryPreview />
      <Reviews />
      <About />
      <WhyUs />
      <HowItWorks />
      <LocationContact />

      <CtaBand
        eyebrow="— Ready for a fresh detail?"
        heading="Book Your {{Detail}} Today"
        subtext="Premium detailing, ceramic coatings, and window tinting in Whitinsville, MA. Quality and customer satisfaction come first."
        showPhone
        layout="center"
      />
    </>
  );
}
