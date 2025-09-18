import { HeroSection } from "@/components/hero-section"
import { CountdownTimer } from "@/components/countdown-timer"
import { BenefitsSection } from "@/components/benefits-section"
import { CurriculumSection } from "@/components/curriculum-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { InstructorSection } from "@/components/instructor-section"
import { PricingSection } from "@/components/pricing-section"
import { RegistrationSection } from "@/components/registration-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-slate-900 to-background">
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-60" />
        <div
          className="absolute top-1/3 right-1/3 w-1 h-1 bg-secondary rounded-full animate-float opacity-40"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-accent rounded-full animate-float opacity-50"
          style={{ animationDelay: "4s" }}
        />
        <div
          className="absolute top-2/3 right-1/4 w-1 h-1 bg-primary rounded-full animate-float opacity-30"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <HeroSection />
      <CountdownTimer />
      <BenefitsSection />
      <CurriculumSection />
      <TestimonialsSection />
      <InstructorSection />
      <PricingSection />
      <RegistrationSection />
      <FAQSection />
      <Footer />
    </main>
  )
}
