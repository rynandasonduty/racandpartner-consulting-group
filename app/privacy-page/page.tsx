import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h1 className="text-3xl font-serif font-bold text-navy mb-8">Privacy Policy</h1>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <p>
            At RAC & Partners, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information.
          </p>
          <h3 className="text-xl font-bold text-navy">1. Information We Collect</h3>
          <p>
            We collect information you provide directly to us, such as when you fill out a contact form, schedule a consultation, or communicate with us via WhatsApp.
          </p>
          <h3 className="text-xl font-bold text-navy">2. How We Use Your Information</h3>
          <p>
            We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to comply with legal obligations.
          </p>
          <h3 className="text-xl font-bold text-navy">3. Contact Us</h3>
          <p>
            If you have any questions about this Privacy Policy, please contact us at contact@racpartners.com.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  )
}