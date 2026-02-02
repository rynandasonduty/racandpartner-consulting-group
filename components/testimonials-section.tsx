"use client"

import { useState, useEffect, useRef } from "react"
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    name: "Raka Pratama",
    role: "Founder, EduTech Startup",
    company: "Belmawa Awardee 2024",
    image: null,
    rating: 5,
    text: "RAC & Partners transformed our chaotic financial records into a comprehensive audit-ready system. We passed our first grant audit with zero findings.",
  },
  {
    name: "Sarah Dewi",
    role: "CEO, AgriConnect",
    company: "Kampus Merdeka Grantee",
    image: null,
    rating: 5,
    text: "Their data-driven approach helped us identify operational inefficiencies we didn't even know existed. Our burn rate decreased by 40% in just 3 months.",
  },
  {
    name: "Budi Santoso",
    role: "Co-founder, HealthHub",
    company: "DIKTI Innovation Award",
    image: null,
    rating: 5,
    text: "The dashboard they built gives us real-time visibility into our startup metrics. Our investors love the transparency and professional reporting.",
  },
  {
    name: "Anita Wijaya",
    role: "Founder, GreenTech Solutions",
    company: "Matching Fund Recipient",
    image: null,
    rating: 5,
    text: "Working with RAC felt like having a Big 4 consulting team at a fraction of the cost. Their student-centric approach truly understands our constraints.",
  },
]

function TestimonialCard({ 
  testimonial, 
  isActive,
  position
}: { 
  testimonial: typeof testimonials[0]
  isActive: boolean
  position: 'left' | 'center' | 'right' | 'hidden'
}) {
  let transform = 'translateX(0) scale(0.7)'
  let opacity = 0
  let zIndex = 0

  switch (position) {
    case 'center':
      transform = 'translateX(0) scale(1)'
      opacity = 1
      zIndex = 30
      break
    case 'left':
      transform = 'translateX(-80%) scale(0.85)'
      opacity = 0.6
      zIndex = 20
      break
    case 'right':
      transform = 'translateX(80%) scale(0.85)'
      opacity = 0.6
      zIndex = 20
      break
    default:
      opacity = 0
  }

  return (
    <div
      className="absolute inset-0 flex items-center justify-center transition-all duration-700 ease-out"
      style={{ transform, opacity, zIndex }}
    >
      <div className={`relative w-full max-w-2xl mx-4 ${isActive ? '' : 'pointer-events-none'}`}>
        {/* Card with 3D effect */}
        <div className="relative glass-card rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden group hover:shadow-2xl transition-shadow duration-500">
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-navy/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Decorative quote mark */}
          <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-gradient-to-br from-gold/20 to-gold/5 blur-2xl" />
          
          <div className="relative">
            {/* Quote icon */}
            <div className="mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-gold to-amber-600 shadow-lg shadow-gold/30">
                <Quote className="w-6 h-6 text-white" fill="currentColor" />
              </div>
            </div>

            {/* Rating stars */}
            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star 
                  key={i} 
                  className="w-5 h-5 text-gold fill-gold" 
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>

            {/* Testimonial text */}
            <p className="text-lg md:text-xl text-navy leading-relaxed mb-8">
              "{testimonial.text}"
            </p>

            {/* Author info */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-navy to-slate-700 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-navy">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                <p className="text-xs text-gold font-medium mt-0.5">{testimonial.company}</p>
              </div>
            </div>
          </div>

          {/* Hover border effect */}
          <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gold/20 transition-colors duration-500 pointer-events-none" />
        </div>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  // Intersection observer for animation trigger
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

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const getPosition = (index: number): 'left' | 'center' | 'right' | 'hidden' => {
    if (index === currentIndex) return 'center'
    if (index === (currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1)) return 'left'
    if (index === (currentIndex + 1) % testimonials.length) return 'right'
    return 'hidden'
  }

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-secondary overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-block text-sm font-semibold text-gold uppercase tracking-wider mb-3">
            Client Success Stories
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl font-serif text-balance">
            Trusted by Ambitious Startups
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from the founders and teams who have transformed their operations with our guidance.
          </p>
        </div>

        {/* 3D Carousel */}
        <div className={`relative h-[400px] md:h-[420px] perspective-1000 transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}>
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              testimonial={testimonial}
              isActive={index === currentIndex}
              position={getPosition(index)}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className={`flex items-center justify-center gap-6 mt-8 transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <button
            type="button"
            onClick={goToPrev}
            className="group p-3 rounded-full glass-card hover:bg-white transition-all hover:shadow-lg hover:scale-110 active:scale-95"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-navy transition-transform group-hover:-translate-x-0.5" />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => {
                  setCurrentIndex(index)
                  setIsAutoPlaying(false)
                  setTimeout(() => setIsAutoPlaying(true), 10000)
                }}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex 
                    ? 'w-8 h-3 bg-gradient-to-r from-gold to-amber-600' 
                    : 'w-3 h-3 bg-navy/20 hover:bg-navy/40'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goToNext}
            className="group p-3 rounded-full glass-card hover:bg-white transition-all hover:shadow-lg hover:scale-110 active:scale-95"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-navy transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  )
}
