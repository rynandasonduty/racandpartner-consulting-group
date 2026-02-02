import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BookOpen } from "lucide-react"

export default function BlogPage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center bg-slate-50 py-20">
        <div className="text-center px-4">
          <BookOpen className="w-16 h-16 text-gold mx-auto mb-6 opacity-80" />
          <h1 className="text-3xl font-serif font-bold text-navy mb-4">Resources & Insights</h1>
          <p className="text-lg text-slate-600">
            There are no Blogs and Resources Available yet. Stay tuned for updates!
          </p>
        </div>
      </div>
      <Footer />
    </main>
  )
}