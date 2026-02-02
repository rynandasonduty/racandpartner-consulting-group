import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Briefcase } from "lucide-react"

export default function JoinUsPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center bg-slate-50 py-20">
        <div className="text-center px-4 max-w-lg mx-auto">
          <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-6">
            <Briefcase className="w-8 h-8 text-navy" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-navy mb-4">Join Our Team</h1>
          <p className="text-lg text-slate-600 mb-8">
            There are no Open Offers at this time, Wait for Your Chance!
          </p>
          <p className="text-sm text-muted-foreground">
            Follow us on social media for updates.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  )
}