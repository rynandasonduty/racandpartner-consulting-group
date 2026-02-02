import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { ServicesSection } from "@/components/services-section"
import { DashboardDemoSection } from "@/components/dashboard-demo-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { AuditCalculator } from "@/components/audit-calculator"
import { ValuesSection } from "@/components/values-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <ServicesSection />
      <DashboardDemoSection />
      <TestimonialsSection />
      <AuditCalculator />
      <ValuesSection />
      <Footer />
    </main>
  )
}
