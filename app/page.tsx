import { Navbar } from "@/components/portfolio/Navbar"
import { HeroSection } from "@/components/portfolio/HeroSection"
import { AboutSection } from "@/components/portfolio/AboutSection"
import { SkillsSection } from "@/components/portfolio/SkillsSection"
import { JourneySection } from "@/components/portfolio/JourneySection"
import { Footer } from "@/components/portfolio/Footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <JourneySection />
      <Footer />
    </main>
  )
}
