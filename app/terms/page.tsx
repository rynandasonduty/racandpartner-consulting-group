import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h1 className="text-3xl font-serif font-bold text-navy mb-8">Terms and Conditions</h1>
        <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          <h3 className="text-xl font-bold text-navy">1. Introduction</h3>
          <p>
            Welcome to RAC & Partners. By accessing our website and services, you agree to be bound by these Terms and Conditions.
          </p>
          <h3 className="text-xl font-bold text-navy">2. Services</h3>
          <p>
            We provide consulting services for student startups. The specific terms of our engagement will be outlined in a separate agreement.
          </p>
          <h3 className="text-xl font-bold text-navy">3. Intellectual Property</h3>
          <p>
            The content on this website, including text, graphics, and logos, is the property of RAC & Partners and is protected by copyright laws.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  )
}