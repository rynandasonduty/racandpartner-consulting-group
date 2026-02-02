"use client"

import { useEffect, useState } from "react"
import { ArrowDown } from "lucide-react"

export function LeadershipHero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen pt-20 flex items-center justify-center overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-white" />
      
      {/* Animated circles */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gold/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-navy/5 rounded-full blur-3xl animate-float-reverse" />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Animated badge */}
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass-gold mb-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}>
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-sm font-semibold text-navy">Meet Our Leadership</span>
        </div>

        {/* Main heading with gradient */}
        <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-serif font-bold mb-8 transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="bg-gradient-to-r from-navy via-navy to-gold bg-clip-text text-transparent">
            Visionary Leaders
          </span>
          <br />
          <span className="text-navy">Driving Excellence</span>
        </h1>

        {/* Description */}
        <p className={`text-lg text-muted-foreground max-w-2xl mx-auto mb-12 transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          Our experienced leadership team combines deep expertise in audit, compliance, and digital transformation. 
          With decades of combined experience, we guide student startups toward sustainable growth and operational excellence.
        </p>

        {/* CTA Buttons */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-1000 delay-400 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <a 
            href="#team"
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-navy text-white font-semibold hover:bg-navy/90 transition-all hover:shadow-lg hover:-translate-y-1"
          >
            Explore the Team
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>
          <a 
            href="https://wa.me/628578122223?text=I'd%20like%20to%20know%20more%20about%20your%20leadership%20team"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-lg border-2 border-navy text-navy font-semibold hover:bg-navy/5 transition-all"
          >
            Schedule a Meeting
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-navy/30 dark:border-gold/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-navy/50 dark:bg-gold/50 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
