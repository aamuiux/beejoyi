import { ContestsSection } from "@/components/home/contests-section";
import { Hero } from "@/components/home/hero";
import { MentorsSection, TestimonialsSection } from "@/components/home/mentors";
import {
  B2BBand,
  FaqSection,
  FinalCta,
  GamesSection,
  HowItWorks,
  MissionSection,
  ParentsSection,
  ShowcaseSection,
  TrustStrip,
} from "@/components/home/sections";

// Section order follows docs/homepage-strategy.md (serial position: find a contest first, join last).
export default function Home() {
  return (
    <main>
      <Hero />
      <MissionSection />
      <TrustStrip />
      <ContestsSection />
      <HowItWorks />
      <ParentsSection />
      <MentorsSection />
      <GamesSection />
      <ShowcaseSection />
      <TestimonialsSection />
      <B2BBand />
      <FaqSection />
      <FinalCta />
    </main>
  );
}
