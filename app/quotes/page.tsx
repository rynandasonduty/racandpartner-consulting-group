"use client"

import React from "react"
import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, Quote, Sparkles, ChevronLeft, ChevronRight } from "lucide-react"

const quotes = [
  {
    text: "Excellence is not a destination but a continuous journey of improvement and dedication to craft.",
    author: "RAC & Partners",
    role: "Core Philosophy",
  },
  {
    text: "Compliance is not a constraint on innovation; it is the foundation upon which sustainable growth is built.",
    author: "Business Wisdom",
    role: "Audit Excellence",
  },
  {
    text: "The best time to establish proper governance is at the beginning. The second best time is now.",
    author: "Strategic Insight",
    role: "Administrative Governance",
  },
  {
    text: "Data without action is just noise. Action without data is just gambling. Together, they create progress.",
    author: "Data Philosophy",
    role: "Decision Making",
  },
  {
    text: "A startup that masters its fundamentals today builds the empire of tomorrow.",
    author: "Growth Mindset",
    role: "Startup Success",
  },
  {
    text: "Every audit passed is not just a checkbox ticked, but trust earned and credibility built.",
    author: "Compliance Principle",
    role: "Trust Building",
  },
  {
    text: "In the chaos of building, documentation is your anchor. In the storm of audits, it becomes your shield.",
    author: "RAC Methodology",
    role: "Documentation Excellence",
  },
  {
    text: "The gap between where you are and where you want to be is bridged by consistent, compliant action.",
    author: "Growth Strategy",
    role: "Operational Excellence",
  },
]

function QuoteCard({ quote, index, isActive, isPrev, isNext }: { 
  quote: typeof quotes[0]
  index: number
  isActive: boolean
  isPrev: boolean
  isNext: boolean 
}) {
  let transform = "translateX(0) scale(0.7) rotateY(0deg)"
  let opacity = 0
  let zIndex = 0

  if (isActive) {
    transform = "translateX(0) scale(1) rotateY(0deg)"
    opacity = 1
    zIndex = 30
  } else if (isPrev) {
    transform = "translateX(-60%) scale(0.8) rotateY(15deg)"
    opacity = 0.4
    zIndex = 20
  } else if (isNext) {
    transform = "translateX(60%) scale(0.8) rotateY(-15deg)"
    opacity = 0.4
    zIndex = 20
  }

  return (
    <div 
      className="absolute inset-0 flex items-center justify-center transition-all duration-700 ease-out preserve-3d"
      style={{ transform, opacity, zIndex }}
    >
      <div className="relative max-w-4xl mx-auto px-8">
        {/* Glassmorphism card */}
        <div className="relative glass rounded-3xl p-10 md:p-14 shadow-2xl overflow-hidden">
          {/* Animated background glow */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          
          {/* Large decorative quote mark */}
          <div className="absolute top-6 left-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold to-amber-600 flex items-center justify-center shadow-lg shadow-gold/30">
              <Quote className="w-8 h-8 text-white" fill="currentColor" />
            </div>
          </div>
          
          {/* Quote text */}
          <blockquote className="relative z-10 pt-16">
            <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-white leading-relaxed text-balance">
              "{quote.text}"
            </p>
          </blockquote>

          {/* Author info */}
          <div className="mt-10 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold to-amber-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              {quote.author.charAt(0)}
            </div>
            <div>
              <div className="text-lg font-semibold text-gold">{quote.author}</div>
              <div className="text-sm text-white/50">{quote.role}</div>
            </div>
          </div>

          {/* Corner decoration */}
          <div className="absolute bottom-0 right-0 w-32 h-32 overflow-hidden">
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-gold/10 to-transparent rounded-full translate-x-1/2 translate-y-1/2" />
          </div>
        </div>
      </div>
    </div>
  )
}

function FloatingParticle({ delay, size }: { delay: number; size: number }) {
  return (
    <div 
      className="absolute rounded-full bg-gold/30 animate-float"
      style={{
        width: size,
        height: size,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        animationDuration: `${4 + Math.random() * 3}s`,
        animationDelay: `${delay}s`,
      }}
    />
  )
}

export default function QuotesPage() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // Parallax mouse effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left - rect.width / 2) / 50
      const y = (e.clientY - rect.top - rect.height / 2) / 50
      setMousePosition({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % quotes.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToQuote = (index: number) => {
    setActiveIndex(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 15000)
  }

  const goToPrev = () => {
    goToQuote(activeIndex === 0 ? quotes.length - 1 : activeIndex - 1)
  }

  const goToNext = () => {
    goToQuote((activeIndex + 1) % quotes.length)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goToNext()
      } else {
        goToPrev()
      }
    }
  }

  const getPrevIndex = () => activeIndex === 0 ? quotes.length - 1 : activeIndex - 1
  const getNextIndex = () => (activeIndex + 1) % quotes.length

  return (
    <main ref={containerRef} className="min-h-screen bg-navy relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-slate-900 to-navy" />
      
      {/* Parallax background layer */}
      <div 
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
      >
        {/* Floating particles */}
        {Array.from({ length: 15 }).map((_, i) => (
          <FloatingParticle key={i} delay={i * 0.2} size={4 + Math.random() * 4} />
        ))}

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[150px] animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[150px] animate-float" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-amber-500/5 rounded-full blur-[100px] animate-float-reverse" />
      </div>

      {/* Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Navigation header */}
      <header className="relative z-20 p-6">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 glass rounded-full px-5 py-3 text-white/80 hover:text-white hover:bg-white/10 transition-all group"
        >
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </Link>
      </header>

      {/* Page title */}
      <div className="relative z-10 text-center pt-4 pb-8">
        <div className="inline-flex items-center gap-3 glass rounded-full px-6 py-3 mb-6">
          <Sparkles className="w-5 h-5 text-gold animate-pulse" />
          <span className="text-sm font-semibold text-white uppercase tracking-wider">Words of Wisdom</span>
          <Sparkles className="w-5 h-5 text-gold animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
        <h1 className="text-3xl md:text-4xl font-serif text-white">
          Inspiring <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-amber-500">Principles</span>
        </h1>
        <p className="mt-3 text-white/50 max-w-md mx-auto px-4">
          Guiding philosophies that drive excellence in everything we do.
        </p>
      </div>

      {/* 3D Quotes carousel */}
      <div 
        className="relative z-10 flex-1 min-h-[55vh] flex items-center perspective-1000"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {quotes.map((quote, index) => (
          <QuoteCard 
            key={index} 
            quote={quote} 
            index={index} 
            isActive={activeIndex === index}
            isPrev={index === getPrevIndex()}
            isNext={index === getNextIndex()}
          />
        ))}
      </div>

      {/* Navigation controls */}
      <div className="relative z-20 pb-12">
        <div className="flex items-center justify-center gap-6">
          {/* Prev button */}
          <button
            type="button"
            onClick={goToPrev}
            className="p-4 rounded-full glass hover:bg-white/10 transition-all hover:scale-110 active:scale-95 group"
            aria-label="Previous quote"
          >
            <ChevronLeft className="w-6 h-6 text-white transition-transform group-hover:-translate-x-0.5" />
          </button>

          {/* Progress dots */}
          <div className="flex items-center gap-2">
            {quotes.map((_, index) => (
              <button
                type="button"
                key={index}
                onClick={() => goToQuote(index)}
                className="relative group p-1"
                aria-label={`Go to quote ${index + 1}`}
              >
                <span className={`block rounded-full transition-all duration-300 ${
                  activeIndex === index 
                    ? 'w-8 h-3 bg-gradient-to-r from-gold to-amber-500' 
                    : 'w-3 h-3 bg-white/30 hover:bg-white/50'
                }`} />
              </button>
            ))}
          </div>

          {/* Next button */}
          <button
            type="button"
            onClick={goToNext}
            className="p-4 rounded-full glass hover:bg-white/10 transition-all hover:scale-110 active:scale-95 group"
            aria-label="Next quote"
          >
            <ChevronRight className="w-6 h-6 text-white transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Quote counter */}
        <div className="text-center mt-6">
          <span className="text-white/40 text-sm font-mono">
            {String(activeIndex + 1).padStart(2, '0')} / {String(quotes.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </main>
  )
}
