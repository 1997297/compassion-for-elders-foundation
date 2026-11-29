import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { MissionVisionSection } from "@/components/MissionVisionSection";
import { ActivitiesSection } from "@/components/ActivitiesSection";
import { GalleryPreviewSection } from "@/components/GalleryPreviewSection";
import { GetInvolvedSection } from "@/components/GetInvolvedSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <MissionVisionSection />
      <ActivitiesSection />
      <GalleryPreviewSection />
      <GetInvolvedSection />
      <ContactSection />
    </>
  );
}
