"use client"

import { Zap, GraduationCap, LineChart } from "lucide-react"
import { useEffect, useRef, useState } from "react"
// Import SpotlightCard
import { SpotlightCard } from "@/components/ui/spotlight-card"

const values = [
  {
    icon: Zap,
    title: "Action-Based Consulting",
    description: "Focused on real execution and tangible results, not just recommendations and advice.",
    stat: "100%",
    statLabel: "Execution Rate",
  },
  {
    icon: GraduationCap,
    title: "Student-Centric Approach",
    description: "Affordable pricing for grant budgets while maintaining Big 4 professional quality standards.",
    stat: "70%",
    statLabel: "Cost Savings",
  },
  {
    icon: LineChart,
    title: "Data-Driven Decisions",
    description: "Every strategy is backed by data analysis for sustainable long-term growth.",
    stat: "3x",
    statLabel: "Faster Growth",
  },
]

function Animated3DOrb() {
  // State untuk menyimpan posisi partikel agar konsisten setelah render
  const [particles, setParticles] = useState<Array<{ top: string; left: string; duration: string; delay: string }>>([])

  useEffect(() => {
    // Generate posisi random hanya di client-side (setelah mount)
    // Ini mencegah error hydration mismatch karena server & client tidak akan beda hasil
    const newParticles = Array.from({ length: 8 }).map(() => ({
      top: `${20 + Math.random() * 60}%`,
      left: `${20 + Math.random() * 60}%`,
      duration: `${3 + Math.random() * 2}s`,
      delay: `${Math.random() * 2}s`,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <div className="relative w-80 h-80 mx-auto">
      {/* Central glowing orb */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-gold via-amber-500 to-orange-600 animate-pulse-glow shadow-2xl shadow-gold/30" />
      </div>
      
      {/* Orbiting ring 1 */}
      <div className="absolute inset-0 animate-spin-slow">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white shadow-lg" />
      </div>
      
      {/* Orbiting ring 2 */}
      <div className="absolute inset-4 border-2 border-dashed border-white/20 rounded-full animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '25s' }}>
        <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-gold shadow-lg" />
      </div>
      
      {/* Orbiting ring 3 */}
      <div className="absolute inset-10 border border-white/10 rounded-full animate-spin-slow" style={{ animationDuration: '30s' }}>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-white/60" />
      </div>

      {/* Floating particles - Dirender dari state, bukan Math.random() langsung */}
      {particles.map((particle, i) => (
        <div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-gold/60"
          style={{
            top: particle.top,
            left: particle.left,
            animation: `float ${particle.duration} ease-in-out infinite`,
            animationDelay: particle.delay,
          }}
        />
      ))}
    </div>
  )
}

function ValueCard({ value, index, isVisible }: { value: typeof values[0]; index: number; isVisible: boolean }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`group relative transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 0.15}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Implementasi SpotlightCard */}
      <SpotlightCard 
        className={`relative rounded-2xl glass p-8 transition-all duration-300 border-none ${
          isHovered ? 'bg-white/15 scale-[1.02] shadow-2xl' : 'bg-white/5'
        }`}
        spotlightColor="rgba(217, 119, 6, 0.25)" // Gold lebih terang untuk background gelap
      >
        {/* Hover glow effect (bawaan lama tetap disimpan untuk ekstra depth) */}
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/20 to-transparent opacity-0 transition-opacity ${
          isHovered ? 'opacity-100' : ''
        }`} />

        <div className="relative flex gap-5 z-10">
          {/* Icon with 3D depth */}
          <div className="shrink-0 relative perspective-1000">
            <div className={`absolute inset-0 bg-gold/30 rounded-xl blur-lg transition-all ${
              isHovered ? 'scale-125 opacity-100' : 'scale-100 opacity-50'
            }`} />
            <div className={`relative inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-gold to-amber-600 p-4 shadow-lg transition-transform preserve-3d ${
              isHovered ? 'rotate-y-12 scale-110' : ''
            }`}
            style={{ transform: isHovered ? 'rotateY(12deg) scale(1.1)' : 'rotateY(0deg) scale(1)' }}
            >
              <value.icon className="h-7 w-7 text-white" strokeWidth={1.5} />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1">
            <h3 className="mb-2 text-xl font-bold text-white">
              {value.title}
            </h3>
            <p className="text-white/70 leading-relaxed text-sm mb-4">
              {value.description}
            </p>
            
            {/* Stat badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 transition-all ${
              isHovered ? 'bg-gold/20' : ''
            }`}>
              <span className="text-2xl font-bold text-gold">{value.stat}</span>
              <span className="text-sm text-white/60">{value.statLabel}</span>
            </div>
          </div>
        </div>

        {/* Decorative corner accent */}
        <div className={`absolute top-0 right-0 w-20 h-20 transition-opacity ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
            <path d="M80 0 L80 80 L0 80" stroke="url(#goldGrad)" strokeWidth="2" fill="none" opacity="0.3" />
            <defs>
              <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D97706" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </SpotlightCard>
    </div>
  )
}

export function ValuesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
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
    <section ref={sectionRef} className="py-20 lg:py-28 bg-navy text-white relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] translate-x-1/4 translate-y-1/4" />
      </div>

      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header dengan Smooth Reveal Animation */}
        <div className="text-center mb-16">
          <span className={`inline-flex items-center gap-2 text-sm font-semibold text-gold uppercase tracking-wider mb-3 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="w-8 h-px bg-gold" />
            Our Methodology
            <span className="w-8 h-px bg-gold" />
          </span>
          
          <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl font-serif text-balance transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Why RAC & Partners?
          </h2>
          
          <p className={`mt-4 text-lg text-white/70 max-w-2xl mx-auto transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            We understand that student startups require a different approach. 
            Big 4 quality at student-friendly pricing.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* 3D Animated Illustration */}
          <div className={`hidden lg:block order-2 lg:order-1 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <Animated3DOrb />
          </div>

          {/* Values Grid */}
          <div className="order-1 lg:order-2 space-y-6">
            {values.map((value, index) => (
              <ValueCard key={index} value={value} index={index} isVisible={isVisible} />
            ))}
          </div>
        </div>

        {/* CTA */}
        {/* Perbaikan Nomor WA: 12 digit (628578122223) */}
        <div className={`mt-16 text-center transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`} style={{ transitionDelay: '0.6s' }}>
          <a
            href="https://wa.me/628578122223?text=Hello%20RAC,%20I%20would%20like%20to%20learn%20more%20about%20your%20services"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-gold to-amber-600 px-10 py-5 text-lg font-semibold text-white shadow-2xl shadow-gold/30 overflow-hidden transition-all hover:shadow-gold/50 hover:scale-105 active:scale-95"
          >
            {/* Shine effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <span className="relative">Start Free Consultation</span>
          </a>
        </div>
      </div>
    </section>
  )
}