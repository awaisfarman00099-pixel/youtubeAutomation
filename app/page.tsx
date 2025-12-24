import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { WhySection } from "@/components/why-section"
import { ModulesSection } from "@/components/modules-section"
import { BonusesSection } from "@/components/bonuses-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { InstructorSection } from "@/components/instructor-section"
import { FAQSection } from "@/components/faq-section"
import { StatsSection } from "@/components/stats-section"
import { EnrollSection } from "@/components/enroll-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { WhatsAppFloatButton } from "@/components/whatsapp-float-button"

export default function Page() {
  const youtubeVideoId = "dQw4w9WgXcQ"

  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection youtubeVideoId={youtubeVideoId} />
      <WhySection />
      <ModulesSection />
      <BonusesSection />
      <TestimonialsSection />
      <InstructorSection />
      <StatsSection />
      <FAQSection />
      <EnrollSection />
      <ContactSection />
      <Footer />
      <WhatsAppFloatButton />
    </main>
  )
}
