"use client"

import { useState, useEffect, useRef } from "react"
import { CheckCircle2, XCircle, AlertTriangle, Calculator, ArrowRight, RotateCcw, MessageCircle } from "lucide-react"

const questions = [
  {
    text: "Are grant funds stored in a separate, dedicated account (not personal)?",
    weight: 30,
  },
  {
    text: "Does every expense over Rp100k have proper physical receipt documentation?",
    weight: 20,
  },
  {
    text: "Do you maintain a daily activity logbook consistently?",
    weight: 15,
  },
  {
    text: "Is current spending aligned with the initial budget plan (RAB)?",
    weight: 25,
  },
  {
    text: "Are tax withholding documents (if applicable) properly stored?",
    weight: 10,
  },
]

function ProgressBar({ current, total }: { current: number; total: number }) {
  const progress = ((current + 1) / total) * 100

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-muted-foreground">
          Question {current + 1} of {total}
        </span>
        <span className="text-sm font-semibold text-gold">{Math.round(progress)}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-gold to-amber-600 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

function ResultScreen({ score, onReset }: { score: number; onReset: () => void }) {
  const [animatedScore, setAnimatedScore] = useState(0)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const duration = 1500
    const steps = 60
    const increment = score / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= score) {
        setAnimatedScore(score)
        clearInterval(timer)
        setTimeout(() => setShowContent(true), 300)
      } else {
        setAnimatedScore(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [score])

  let status: { label: string; description: string; color: string; bgColor: string; icon: typeof CheckCircle2 }

  if (score >= 80) {
    status = {
      label: "Audit Ready!",
      description: "Excellent! Your documentation is well-organized. You're prepared for the audit process.",
      color: "text-emerald-600",
      bgColor: "from-emerald-500/20 to-emerald-500/5",
      icon: CheckCircle2,
    }
  } else if (score >= 50) {
    status = {
      label: "Needs Attention",
      description: "You have a foundation, but there are gaps that could cause issues during audit. We can help.",
      color: "text-amber-600",
      bgColor: "from-amber-500/20 to-amber-500/5",
      icon: AlertTriangle,
    }
  } else {
    status = {
      label: "High Risk!",
      description: "Critical compliance gaps detected. Immediate action required to avoid audit failures.",
      color: "text-red-600",
      bgColor: "from-red-500/20 to-red-500/5",
      icon: XCircle,
    }
  }

  const waMessage = `Hello RAC, I just took the Audit Readiness test and scored ${score}%. I would like to discuss how to improve my startup's compliance.`

  return (
    <div className="text-center">
      {/* Score Circle */}
      <div className="relative w-48 h-48 mx-auto mb-8">
        {/* Background circle */}
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="#e2e8f0"
            strokeWidth="12"
            fill="none"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="url(#scoreGradient)"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${(animatedScore / 100) * 553} 553`}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-bold text-navy font-serif">{animatedScore}</span>
          <span className="text-sm text-muted-foreground">out of 100</span>
        </div>
      </div>

      {/* Status */}
      <div className={`transition-all duration-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${status.bgColor} mb-4`}>
          <status.icon className={`w-5 h-5 ${status.color}`} />
          <span className={`font-semibold ${status.color}`}>{status.label}</span>
        </div>
        
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          {status.description}
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`https://wa.me/6285781222223?text=${encodeURIComponent(waMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-gold to-amber-600 text-white font-semibold shadow-lg shadow-gold/30 hover:shadow-xl hover:scale-105 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            Consult Your Results
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
          
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl glass-card text-navy font-semibold hover:bg-white transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Test
          </button>
        </div>
      </div>
    </div>
  )
}

export function AuditCalculator() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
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

  const handleAnswer = (isYes: boolean) => {
    if (isAnimating) return
    
    setIsAnimating(true)
    
    if (isYes) {
      setScore((prev) => prev + questions[currentIndex].weight)
    }

    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((prev) => prev + 1)
      } else {
        setShowResult(true)
      }
      setIsAnimating(false)
    }, 300)
  }

  const handleReset = () => {
    setCurrentIndex(0)
    setScore(0)
    setShowResult(false)
  }

  return (
    <section ref={sectionRef} className="py-20 lg:py-28 bg-navy text-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] translate-x-1/4 translate-y-1/4" />
      </div>

      {/* Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <Calculator className="w-4 h-4 text-gold" />
            <span className="text-sm font-medium">Interactive Tool</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl font-serif text-balance">
            Audit Readiness Calculator
          </h2>
          <p className="mt-4 text-lg text-white/70 max-w-xl mx-auto">
            Answer 5 quick questions to assess your startup's audit compliance status.
          </p>
        </div>

        {/* Calculator Card */}
        <div className={`transition-all duration-1000 delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        }`}>
          <div className="glass-card rounded-3xl p-8 md:p-10 shadow-2xl">
            {!showResult ? (
              <>
                <ProgressBar current={currentIndex} total={questions.length} />
                
                {/* Question */}
                <div className={`transition-all duration-300 ${isAnimating ? 'opacity-0 translate-x-8' : 'opacity-100 translate-x-0'}`}>
                  <h3 className="text-xl md:text-2xl font-semibold text-navy mb-8 text-balance">
                    {questions[currentIndex].text}
                  </h3>

                  {/* Answer buttons */}
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => handleAnswer(true)}
                      disabled={isAnimating}
                      className="group relative p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-100 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                    >
                      <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
                      <span className="text-lg font-semibold text-emerald-700">Yes</span>
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => handleAnswer(false)}
                      disabled={isAnimating}
                      className="group relative p-6 rounded-2xl bg-red-50 border-2 border-red-200 hover:border-red-400 hover:bg-red-100 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
                    >
                      <XCircle className="w-8 h-8 text-red-600 mx-auto mb-2" />
                      <span className="text-lg font-semibold text-red-700">No</span>
                    </button>
                  </div>
                </div>

                {/* Weight indicator */}
                <div className="mt-6 text-center">
                  <span className="text-sm text-muted-foreground">
                    Weight: <span className="font-semibold text-gold">{questions[currentIndex].weight} points</span>
                  </span>
                </div>
              </>
            ) : (
              <ResultScreen score={score} onReset={handleReset} />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
