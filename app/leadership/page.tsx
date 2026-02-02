import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { LeadershipHero } from "@/components/leadership-hero"
import { LeadershipTeam } from "@/components/leadership-team"

export const metadata = {
  title: "Leadership | RAC & Partners",
  description: "Meet the visionary leadership team driving excellence at RAC & Partners.",
}

export default function LeadershipPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <LeadershipHero />
      <LeadershipTeam />
      <Footer />
    </main>
  )
}
