import AlmaMaterSection from "@/components/sections/AlmaMaterSection";
import ChaptersSection from "@/components/sections/ChaptersSection";
import CommitmentSection from "@/components/sections/CommitmentSection";
import GivingBackSection from "@/components/sections/GivingBackSection";
import Hero from "@/components/sections/Hero";
import NewsHighlights from "@/components/sections/NewsHighlights";
import TestimonialsSection from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <NewsHighlights />
      <CommitmentSection />
      <AlmaMaterSection />
      <GivingBackSection />
      <ChaptersSection />
      <TestimonialsSection />
    </>
  );
}
