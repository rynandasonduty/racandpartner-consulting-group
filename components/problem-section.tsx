"use client"

import { FileWarning, Folders, Users } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const problems = [
  {
    icon: FileWarning,
    title: "Compliance Burden",
    description:
      "Team energy is drained by periodic audit reports instead of product innovation and market growth.",
  },
  {
    icon: Folders,
    title: "Administrative Complexity",
    description:
      "Risk of administrative non-compliance that delays fund disbursement and project milestones.",
  },
  {
    icon: Users,
    title: "Expertise Gap",
    description:
      "Limited access to professional consultants who understand the unique context of student startups.",
  },
]

function AnimatedDocuments() {
  return (
    <div className="relative w-full h-[400px] perspective-1000">
      {/* Central stressed figure representation */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-navy/5 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full bg-navy/10 flex items-center justify-center animate-pulse">
          <svg className="w-8 h-8 text-navy/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
      </div>

      {/* Floating Document 1 - Top Left */}
      <div 
        className="absolute top-8 left-8 w-28 h-36 glass-card rounded-lg shadow-xl animate-float p-3 preserve-3d"
        style={{ animationDelay: '0s' }}
      >
        <div className="w-full h-2 bg-gold rounded mb-2" />
        <div className="space-y-1.5">
          <div className="w-full h-1.5 bg-navy/10 rounded" />
          <div className="w-4/5 h-1.5 bg-navy/10 rounded" />
          <div className="w-3/4 h-1.5 bg-navy/10 rounded" />
          <div className="w-full h-1.5 bg-navy/10 rounded" />
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse">
          !
        </div>
      </div>

      {/* Floating Document 2 - Top Right */}
      <div 
        className="absolute top-4 right-12 w-32 h-40 glass-card rounded-lg shadow-xl animate-float-reverse p-3 preserve-3d"
        style={{ animationDelay: '0.3s' }}
      >
        <div className="w-full h-2 bg-navy/20 rounded mb-2" />
        <div className="space-y-1.5">
          <div className="w-full h-1.5 bg-navy/10 rounded" />
          <div className="w-3/4 h-1.5 bg-navy/10 rounded" />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="h-8 bg-gold/20 rounded" />
          <div className="h-8 bg-gold/30 rounded" />
        </div>
      </div>

      {/* Floating Document 3 - Bottom Left */}
      <div 
        className="absolute bottom-16 left-4 w-30 h-38 glass-card rounded-lg shadow-xl animate-float-slow p-3 preserve-3d"
        style={{ animationDelay: '0.6s' }}
      >
        <div className="w-full h-2 bg-gold/50 rounded mb-2" />
        <div className="space-y-1.5">
          <div className="w-full h-1.5 bg-navy/10 rounded" />
          <div className="w-4/5 h-1.5 bg-navy/10 rounded" />
          <div className="w-full h-1.5 bg-navy/10 rounded" />
        </div>
        <div className="mt-3 w-full h-6 bg-navy/5 rounded flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-gold rounded" />
        </div>
      </div>

      {/* Floating Document 4 - Bottom Right */}
      <div 
        className="absolute bottom-8 right-8 w-28 h-32 glass-card rounded-lg shadow-xl animate-float p-3 preserve-3d"
        style={{ animationDelay: '0.9s' }}
      >
        <div className="flex gap-1 mb-2">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="h-16 bg-gradient-to-b from-navy/10 to-transparent rounded flex items-end justify-around pb-2">
          <div className="w-3 h-4 bg-gold/40 rounded-t" />
          <div className="w-3 h-8 bg-gold/60 rounded-t" />
          <div className="w-3 h-6 bg-gold rounded-t" />
        </div>
      </div>

      {/* Clock - Center Bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-16 glass-card rounded-full shadow-lg flex items-center justify-center animate-pulse-glow">
        <div className="w-12 h-12 rounded-full border-2 border-gold/50 flex items-center justify-center">
          <div className="relative w-full h-full">
            <div className="absolute top-1/2 left-1/2 w-0.5 h-4 bg-navy origin-bottom -translate-x-1/2 -translate-y-full animate-spin-slow" />
            <div className="absolute top-1/2 left-1/2 w-0.5 h-3 bg-gold origin-bottom -translate-x-1/2 -translate-y-full" style={{ transform: 'translateX(-50%) translateY(-100%) rotate(90deg)' }} />
          </div>
        </div>
      </div>

      {/* Stress Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400">
        <path d="M100 80 Q150 150 200 200" stroke="#D97706" strokeWidth="1" strokeDasharray="4 4" fill="none" opacity="0.3" className="animate-pulse" />
        <path d="M300 60 Q250 140 200 200" stroke="#D97706" strokeWidth="1" strokeDasharray="4 4" fill="none" opacity="0.3" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
        <path d="M80 280 Q140 240 200 200" stroke="#D97706" strokeWidth="1" strokeDasharray="4 4" fill="none" opacity="0.3" className="animate-pulse" style={{ animationDelay: '1s' }} />
        <path d="M320 300 Q260 250 200 200" stroke="#D97706" strokeWidth="1" strokeDasharray="4 4" fill="none" opacity="0.3" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
      </svg>
    </div>
  )
}

export function ProblemSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            problems.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index])
              }, index * 200)
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="about" className="py-20 lg:py-28 bg-secondary overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-gold uppercase tracking-wider mb-3">
            The Challenge
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl font-serif text-balance">
            Post-Funding Startup Challenges
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            After securing grants, many student startups face new challenges that 
            divert focus from core product development and market growth.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Animated Illustration */}
          <div className="order-2 lg:order-1">
            <AnimatedDocuments />
          </div>

          {/* Problem Cards */}
          <div className="order-1 lg:order-2 space-y-6">
            {problems.map((problem, index) => (
              <div
                key={index}
                className={`group relative rounded-xl glass-card p-6 shadow-lg transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] ${
                  visibleCards.includes(index) 
                    ? 'opacity-100 translate-x-0' 
                    : 'opacity-0 translate-x-10'
                }`}
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div className="flex gap-4">
                  {/* Icon with 3D effect */}
                  <div className="shrink-0 relative">
                    <div className="absolute inset-0 bg-gold/20 rounded-xl blur-md transform translate-y-1" />
                    <div className="relative inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-gold/20 to-gold/10 p-4 transition-transform group-hover:scale-110 group-hover:rotate-3">
                      <problem.icon className="h-6 w-6 text-gold" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-navy">
                      {problem.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {problem.description}
                    </p>
                  </div>
                </div>

                {/* Decorative Number */}
                <span className="absolute top-4 right-4 text-5xl font-bold text-navy/5 font-serif transition-all group-hover:text-gold/10">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Hover gradient border effect */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="absolute inset-0 rounded-xl border border-gold/30" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
