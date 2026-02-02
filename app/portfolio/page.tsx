import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Construction } from "lucide-react"

export default function PortfolioPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center bg-slate-50 py-20">
        <div className="text-center px-4">
          <Construction className="w-16 h-16 text-gold mx-auto mb-6 opacity-80" />
          <h1 className="text-4xl font-serif font-bold text-navy mb-4">Our Portfolio</h1>
          <p className="text-muted-foreground max-w-md mx-auto mb-8">
            We are currently curating our success stories. Stay tuned to see how we've helped student startups thrive.
          </p>
          <div className="inline-flex items-center justify-center px-6 py-3 border border-slate-200 rounded-lg bg-white text-sm text-slate-500">
            Coming Soon
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}