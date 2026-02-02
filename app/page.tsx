import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { ServicesSection } from "@/components/services-section"
import { DashboardDemoSection } from "@/components/dashboard-demo-section"
// Hapus TestimonialsSection
import { AuditCalculator } from "@/components/audit-calculator"
import { ValuesSection } from "@/components/values-section"
import { Footer } from "@/components/footer"
import { FaqSection } from "@/components/faq-section" // Import Baru

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <ServicesSection />
      <DashboardDemoSection />
      <FaqSection /> {/* Gantikan Testimonials */}
      <AuditCalculator />
      <ValuesSection />
      <Footer />
    </main>
  )
}