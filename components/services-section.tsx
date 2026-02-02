"use client"

import { ShieldCheck, BarChart3, Layout, CheckCircle2, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
// Import SpotlightCard (Pastikan file ini sudah dibuat di components/ui/spotlight-card.tsx)
import { SpotlightCard } from "@/components/ui/spotlight-card"

const services = [
  {
    icon: ShieldCheck,
    title: "Audit & Compliance Shield",
    description:
      "Comprehensive financial report preparation and audit-ready documentation for grant programs (Belmawa/Kampus Merdeka).",
    outputs: ["Organized Financial Reports", "Audit-Ready Documentation", "Compliance Checklist"],
    waMessage: "Hello RAC, I am interested in the Audit & Compliance Shield service",
    gradient: "from-emerald-500/20 via-green-500/10 to-teal-500/20",
    iconBg: "from-emerald-500 to-teal-600",
  },
  {
    icon: BarChart3,
    title: "Operational Excellence Strategy",
    description:
      "Business process analysis to detect waste and ensure fund utilization aligns with approved budget plans.",
    outputs: ["Standard Operating Procedures", "Efficiency Analysis Report", "Budget Optimization Plan"],
    waMessage: "Hello RAC, I am interested in the Operational Excellence Strategy service",
    gradient: "from-gold/20 via-amber-500/10 to-orange-500/20",
    iconBg: "from-gold to-amber-600",
  },
  {
    icon: Layout,
    title: "Digital Growth & Dashboarding",
    description:
      "Landing page development and performance dashboards for transparent reporting to investors and institutions.",
    outputs: ["Company Profile Website", "Performance Dashboard", "Analytics Integration"],
    waMessage: "Hello RAC, I am interested in the Digital Growth & Dashboarding service",
    gradient: "from-blue-500/20 via-indigo-500/10 to-violet-500/20",
    iconBg: "from-blue-500 to-indigo-600",
  },
]

// Desktop Card - uses normal flow positioning with Spotlight Effect & Reveal Animation
function DesktopCard({ 
  service, 
  index,
  isVisible
}: { 
  service: typeof services[0]
  index: number
  isVisible: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={`relative h-full transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      style={{ transitionDelay: `${index * 200}ms` }} // Staggered delay per card
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`relative h-full flex flex-col rounded-2xl transition-all duration-500 ${
        isHovered ? 'shadow-2xl scale-[1.02] -translate-y-2' : 'shadow-xl'
      }`}>
        {/* Implementasi SpotlightCard sebagai wrapper konten utama */}
        <SpotlightCard 
          className="relative flex flex-col flex-1 glass-card rounded-2xl overflow-hidden border-none h-full"
          spotlightColor="rgba(217, 119, 6, 0.15)" // Warna Gold halus
        >
          {/* Animated gradient background */}
          <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-50 transition-opacity ${
            isHovered ? 'opacity-80' : ''
          }`} />
          
          {/* Top decorative element */}
          <div className={`absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-transform ${
            isHovered ? 'scale-150' : ''
          }`} />
          
          {/* Card Content */}
          <div className="relative flex flex-col flex-1 p-8 z-10">
            {/* Icon with 3D effect */}
            <div className="mb-6 relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${service.iconBg} rounded-2xl blur-xl opacity-50 transform translate-y-2 transition-all ${
                isHovered ? 'opacity-70 blur-2xl' : ''
              }`} />
              <div className={`relative inline-flex items-center justify-center rounded-2xl bg-gradient-to-br ${service.iconBg} p-5 shadow-lg transition-all ${
                isHovered ? 'scale-110 rotate-3' : ''
              }`}>
                <service.icon className="h-8 w-8 text-white" strokeWidth={1.5} />
              </div>
            </div>

            {/* Title & Description */}
            <h3 className="mb-4 text-2xl font-bold text-navy">
              {service.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {service.description}
            </p>

            {/* Outputs with animated checkmarks */}
            <div className="mb-8 flex-1">
              <p className="text-sm font-semibold text-navy mb-4 uppercase tracking-wider">Deliverables</p>
              <ul className="space-y-3">
                {service.outputs.map((output, outputIndex) => (
                  <li
                    key={outputIndex}
                    className="flex items-center gap-3 text-muted-foreground group/item"
                  >
                    <span className={`flex-shrink-0 w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center transition-all ${
                      isHovered ? 'bg-gold/30 scale-110' : ''
                    }`}
                    style={{ transitionDelay: `${outputIndex * 50}ms` }}
                    >
                      <CheckCircle2 className="h-4 w-4 text-gold" strokeWidth={2} />
                    </span>
                    <span className="group-hover/item:text-navy transition-colors">{output}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button with hover effect */}
            {/* Perbaikan Nomor WA: 12 digit (628578122223) */}
            <a
              href={`https://wa.me/6285781222223?text=${encodeURIComponent(service.waMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn relative inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-8 py-4 text-base font-semibold text-white overflow-hidden transition-all hover:shadow-2xl z-20"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-gold to-amber-600 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
              <span className="relative flex items-center gap-2">
                Get Started
                <ArrowRight className="h-5 w-5 transition-transform group-hover/btn:translate-x-1" strokeWidth={1.5} />
              </span>
            </a>
          </div>

          {/* Card number */}
          <div className="absolute top-6 right-6 text-7xl font-bold text-navy/5 font-serif pointer-events-none">
            {String(index + 1).padStart(2, "0")}
          </div>
          
          {/* Hover border glow (Managed by SpotlightCard internally, but keeping this for extra gold tint) */}
          <div className={`absolute inset-0 rounded-2xl border-2 border-transparent transition-all pointer-events-none ${
            isHovered ? 'border-gold/30' : ''
          }`} />
        </SpotlightCard>
      </div>
    </div>
  )
}

// Mobile Carousel Card - uses absolute positioning for 3D effect
function MobileCard({ 
  service, 
  index, 
  isActive,
  position 
}: { 
  service: typeof services[0]
  index: number
  isActive: boolean
  position: 'left' | 'center' | 'right' | 'hidden'
}) {
  const [isHovered, setIsHovered] = useState(false)
  
  let transform = 'translateX(0) scale(0.7) rotateY(0deg)'
  let opacity = 0
  let zIndex = 0

  switch (position) {
    case 'center':
      transform = 'translateX(0) scale(1) rotateY(0deg)'
      opacity = 1
      zIndex = 30
      break
    case 'left':
      transform = 'translateX(-70%) scale(0.85) rotateY(15deg)'
      opacity = 0.6
      zIndex = 20
      break
    case 'right':
      transform = 'translateX(70%) scale(0.85) rotateY(-15deg)'
      opacity = 0.6
      zIndex = 20
      break
    default:
      opacity = 0
  }

  return (
    <div
      className="absolute inset-0 flex items-center justify-center transition-all duration-700 ease-out"
      style={{ 
        transform, 
        opacity, 
        zIndex,
        transformStyle: 'preserve-3d',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`relative w-full max-w-md mx-4 ${isActive ? '' : 'pointer-events-none'}`}>
        <div className={`relative flex flex-col rounded-2xl overflow-hidden transition-all duration-500 ${
          isHovered && isActive ? 'shadow-2xl scale-[1.02]' : 'shadow-xl'
        }`}>
          <div className="relative flex flex-col flex-1 glass-card rounded-2xl overflow-hidden">
            {/* Animated gradient background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-50 transition-opacity ${
              isHovered ? 'opacity-80' : ''
            }`} />
            
            {/* Top decorative element */}
            <div className={`absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-transform ${
              isHovered ? 'scale-150' : ''
            }`} />
            
            {/* Card Content */}
            <div className="relative flex flex-col flex-1 p-8">
              {/* Icon with 3D effect */}
              <div className="mb-6 relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${service.iconBg} rounded-2xl blur-xl opacity-50 transform translate-y-2 transition-all ${
                  isHovered ? 'opacity-70 blur-2xl' : ''
                }`} />
                <div className={`relative inline-flex items-center justify-center rounded-2xl bg-gradient-to-br ${service.iconBg} p-5 shadow-lg transition-all ${
                  isHovered ? 'scale-110 rotate-3' : ''
                }`}>
                  <service.icon className="h-8 w-8 text-white" strokeWidth={1.5} />
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="mb-4 text-2xl font-bold text-navy">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {service.description}
              </p>

              {/* Outputs with animated checkmarks */}
              <div className="mb-8 flex-1">
                <p className="text-sm font-semibold text-navy mb-4 uppercase tracking-wider">Deliverables</p>
                <ul className="space-y-3">
                  {service.outputs.map((output, outputIndex) => (
                    <li
                      key={outputIndex}
                      className="flex items-center gap-3 text-muted-foreground group/item"
                    >
                      <span className={`flex-shrink-0 w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center transition-all ${
                        isHovered ? 'bg-gold/30 scale-110' : ''
                      }`}
                      style={{ transitionDelay: `${outputIndex * 50}ms` }}
                      >
                        <CheckCircle2 className="h-4 w-4 text-gold" strokeWidth={2} />
                      </span>
                      <span className="group-hover/item:text-navy transition-colors">{output}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button with hover effect */}
              {/* Perbaikan Nomor WA: 12 digit (628578122223) */}
              <a
                href={`https://wa.me/6285781222223?text=${encodeURIComponent(service.waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn relative inline-flex items-center justify-center gap-2 rounded-xl bg-navy px-8 py-4 text-base font-semibold text-white overflow-hidden transition-all hover:shadow-2xl"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-gold to-amber-600 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                <span className="relative flex items-center gap-2">
                  Get Started
                  <ArrowRight className="h-5 w-5 transition-transform group-hover/btn:translate-x-1" strokeWidth={1.5} />
                </span>
              </a>
            </div>

            {/* Card number */}
            <div className="absolute top-6 right-6 text-7xl font-bold text-navy/5 font-serif">
              {String(index + 1).padStart(2, "0")}
            </div>
            
            {/* Hover border glow */}
            <div className={`absolute inset-0 rounded-2xl border-2 border-transparent transition-all pointer-events-none ${
              isHovered && isActive ? 'border-gold/30' : ''
            }`} />
          </div>
        </div>
      </div>
    </div>
  )
}

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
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

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % services.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const getPosition = (index: number): 'left' | 'center' | 'right' | 'hidden' => {
    if (index === activeIndex) return 'center'
    if (index === (activeIndex === 0 ? services.length - 1 : activeIndex - 1)) return 'left'
    if (index === (activeIndex + 1) % services.length) return 'right'
    return 'hidden'
  }

  const goToSlide = (index: number) => {
    setActiveIndex(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const goToPrev = () => {
    goToSlide(activeIndex === 0 ? services.length - 1 : activeIndex - 1)
  }

  const goToNext = () => {
    goToSlide((activeIndex + 1) % services.length)
  }

  return (
    <section ref={sectionRef} id="services" className="py-20 lg:py-28 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header dengan Smooth Reveal Animation */}
        <div className="text-center mb-16">
          <span className={`inline-block text-sm font-semibold text-gold uppercase tracking-wider mb-3 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Our Services
          </span>
          <h2 className={`text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl font-serif text-balance transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Integrated Solutions for Growth
          </h2>
          <p className={`mt-4 text-lg text-muted-foreground max-w-2xl mx-auto transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Three service pillars specifically designed for the unique needs of 
            student startups in Indonesia.
          </p>
        </div>

        {/* Desktop Grid View - Spotlight & Reveal Animation Applied */}
        <div className="hidden lg:grid gap-8 lg:grid-cols-3">
          {services.map((service, index) => (
            <DesktopCard 
              key={index} 
              service={service} 
              index={index} 
              isVisible={isVisible} // Pass state isVisible ke kartu
            />
          ))}
        </div>

        {/* Mobile/Tablet 3D Carousel - Reveal Animation Applied */}
        <div className={`lg:hidden relative transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}>
          <div 
            className="relative h-[600px]"
            style={{ perspective: '1000px' }}
          >
            {services.map((service, index) => (
              <MobileCard 
                key={index} 
                service={service} 
                index={index} 
                isActive={activeIndex === index}
                position={getPosition(index)}
              />
            ))}
          </div>

          {/* Carousel Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              type="button"
              onClick={goToPrev}
              className="p-3 rounded-full glass-card hover:bg-white transition-colors hover:shadow-lg hover:scale-110 active:scale-95"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-6 h-6 text-navy" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {services.map((_, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 rounded-full ${
                    activeIndex === index 
                      ? 'w-8 h-3 bg-gradient-to-r from-gold to-amber-600' 
                      : 'w-3 h-3 bg-navy/20 hover:bg-navy/40'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goToNext}
              className="p-3 rounded-full glass-card hover:bg-white transition-colors hover:shadow-lg hover:scale-110 active:scale-95"
              aria-label="Next slide"
            >
              <ChevronRight className="w-6 h-6 text-navy" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}