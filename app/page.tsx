import { HeroSection } from "@/components/home/hero-section"
import { ServicesGrid } from "@/components/home/services-grid"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { AboutPreview } from "@/components/home/about-preview"
import { LocationSection } from "@/components/home/location-section"
import { ValuesSection } from "@/components/home/values-section"
import { TeamSection } from "@/components/home/team-section"
import { CTASection } from "@/components/home/cta-section"

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesGrid />
      <AboutPreview />
      <TestimonialsSection />
      <ValuesSection />
      <LocationSection />
      <TeamSection />
      <CTASection />
    </>
  )
}
