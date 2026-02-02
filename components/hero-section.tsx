"use client"

import React from "react"
import { ArrowRight, Play, Sparkles } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"

function FloatingCard({ className, delay = 0, children }: { className?: string; delay?: number; children: React.ReactNode }) {
  return (
    <div 
      className={`absolute glass-card rounded-xl shadow-2xl ${className}`}
      style={{ 
        animationDelay: `${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

function HeroIllustration() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) / 25
      const y = (e.clientY - rect.top - rect.height / 2) / 25
      setMousePosition({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[500px] perspective-1000"
    >
      {/* Main 3D Card */}
      <div 
        className="absolute inset-0 flex items-center justify-center preserve-3d transition-transform duration-300 ease-out"
        style={{ 
          transform: `rotateY(${mousePosition.x}deg) rotateX(${-mousePosition.y}deg)` 
        }}
      >
        {/* Central Dashboard Card */}
        <div className="relative w-80 h-64 glass-card rounded-2xl shadow-2xl p-6 preserve-3d hover:shadow-3xl transition-shadow duration-500">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-navy/5 rounded-2xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="space-y-3">
              <div className="h-4 w-32 bg-navy/20 rounded animate-pulse" />
              <div className="h-3 w-full bg-navy/10 rounded" />
              <div className="h-3 w-4/5 bg-navy/10 rounded" />
            </div>
            <div className="mt-6 flex gap-3">
              <div className="flex-1 h-20 bg-gradient-to-t from-gold/40 to-gold/20 rounded-lg relative overflow-hidden">
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gold/30 animate-pulse" />
              </div>
              <div className="flex-1 h-20 bg-gradient-to-t from-gold/60 to-gold/30 rounded-lg relative overflow-hidden">
                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gold/40 animate-pulse" style={{ animationDelay: '0.5s' }} />
              </div>
              <div className="flex-1 h-20 bg-gradient-to-t from-gold to-gold/50 rounded-lg relative overflow-hidden">
                <div className="absolute bottom-0 left-0 right-0 h-full bg-gold/50 animate-pulse" style={{ animationDelay: '1s' }} />
              </div>
            </div>
          </div>
          
          {/* Glow effect */}
          <div className="absolute -inset-4 bg-gold/10 rounded-3xl blur-2xl -z-10 animate-pulse-glow" />
        </div>
      </div>

      {/* Floating Elements */}
      <FloatingCard 
        className="top-8 left-4 p-4 animate-float hover-lift" 
        delay={0}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Audit Status</div>
            <div className="text-sm font-semibold text-navy">Compliant</div>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard 
        className="top-16 right-0 p-4 animate-float-reverse hover-lift" 
        delay={0.5}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center animate-glow">
            <span className="text-gold font-bold text-sm">98%</span>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Efficiency</div>
            <div className="text-sm font-semibold text-navy">Optimized</div>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard 
        className="bottom-24 left-0 p-4 animate-float-slow hover-lift" 
        delay={1}
      >
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-navy/80 border-2 border-white" />
            <div className="w-8 h-8 rounded-full bg-gold/80 border-2 border-white" />
            <div className="w-8 h-8 rounded-full bg-navy/60 border-2 border-white" />
          </div>
          <span className="text-xs text-muted-foreground ml-2">50+ Startups</span>
        </div>
      </FloatingCard>

      <FloatingCard 
        className="bottom-16 right-4 p-3 animate-float hover-lift" 
        delay={1.5}
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-navy flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div className="text-xs">
            <div className="text-green-600 font-semibold">+127%</div>
            <div className="text-muted-foreground">Growth</div>
          </div>
        </div>
      </FloatingCard>

      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gold/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-navy/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      {/* Orbiting particle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px]">
        <div className="absolute inset-0 animate-orbit">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-gold rounded-full shadow-lg shadow-gold/50" />
        </div>
      </div>
    </div>
  )
}

function AnimatedCounter({ value, suffix = "" }: { value: string; suffix?: string }) {
  const [count, setCount] = useState(0)
  const numericValue = parseInt(value.replace(/[^0-9]/g, "")) || 0
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return
    
    const duration = 2000
    const steps = 60
    const increment = numericValue / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= numericValue) {
        setCount(numericValue)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, numericValue])

  return (
    <div ref={ref} className="text-3xl font-bold text-navy font-serif">
      {count}{suffix}
    </div>
  )
}

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-secondary" />
      
      {/* Animated Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating Gradient Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gold/10 rounded-full blur-[100px] animate-float-slow" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-navy/5 rounded-full blur-[120px] animate-float" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-2 mb-8 animate-pulse-glow">
              <Sparkles className="h-4 w-4 text-gold animate-pulse" />
              <span className="text-sm font-medium text-navy">
                Strategic Partner for Student Startups
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl lg:text-6xl font-serif text-balance">
              Excellence in Execution.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-amber-500 to-gold animate-text-gradient">
                Compliance for Growth.
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground max-w-xl" style={{ animationDelay: '0.2s' }}>
              We empower student startups with professional administrative governance, 
              audit compliance, and digital acceleration. Focus on innovation while 
              we handle the complexities.
            </p>

            {/* CTA */}
            <div className="mt-10 flex items-center gap-4 flex-wrap">
              <a
                href="#services"
                className="group relative inline-flex items-center justify-center gap-2 rounded-full bg-navy px-8 py-4 text-base font-semibold text-white shadow-lg overflow-hidden transition-all hover:shadow-2xl hover:scale-105 active:scale-95"
              >
                {/* Shimmer effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative flex items-center gap-2">
                  Explore Services
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
              <Link
                href="/quotes"
                className="group inline-flex items-center justify-center gap-3 rounded-full glass-card px-6 py-4 text-base font-semibold text-navy transition-all hover:shadow-lg hover:scale-105 active:scale-95"
              >
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-gold/20 group-hover:bg-gold/30 transition-colors">
                  <Play className="h-4 w-4 text-gold fill-gold" />
                </span>
                View Quotes
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-8">
              {[
                { value: "50", suffix: "+", label: "Startups Assisted" },
                { value: "100", suffix: "%", label: "Audit Compliance" },
                { value: "3", suffix: "x", label: "Time Efficiency" },
                { value: "24", suffix: "/7", label: "Team Support" },
              ].map((stat, index) => (
                <div 
                  key={stat.label}
                  className={`group transition-all duration-700 hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
                  style={{ transitionDelay: `${0.4 + index * 0.1}s` }}
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <div className="mt-1 text-sm text-muted-foreground group-hover:text-navy transition-colors">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Illustration */}
          <div className="hidden lg:block">
            <HeroIllustration />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border-2 border-navy/30 dark:border-gold/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-navy/50 dark:bg-gold/50 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
