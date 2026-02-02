"use client"

import { useState, useEffect, useRef } from "react"
import { TrendingUp, DollarSign, BarChart3, Activity, ArrowUpRight, ExternalLink } from "lucide-react"
import {
  Area,
  AreaChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

// Mock data
const monthlyData = [
  { month: "Jan", income: 50, spent: 30 },
  { month: "Feb", income: 45, spent: 35 },
  { month: "Mar", income: 60, spent: 40 },
  { month: "Apr", income: 55, spent: 45 },
  { month: "May", income: 70, spent: 50 },
  { month: "Jun", income: 65, spent: 55 },
]

const categoryData = [
  { name: "Operations", value: 35, color: "#0f172a" },
  { name: "Marketing", value: 25, color: "#d97706" },
  { name: "Production", value: 25, color: "#64748b" },
  { name: "Legal", value: 15, color: "#94a3b8" },
]

const kpiCards = [
  {
    title: "Remaining Grant",
    value: "Rp 127.5M",
    change: "+12%",
    icon: DollarSign,
    trend: "up",
  },
  {
    title: "Monthly Burn Rate",
    value: "Rp 45M",
    change: "-8%",
    icon: TrendingUp,
    trend: "down",
  },
  {
    title: "Work Progress",
    value: "78%",
    change: "+5%",
    icon: Activity,
    trend: "up",
  },
]

function KPICard({ 
  card, 
  index, 
  isVisible 
}: { 
  card: typeof kpiCards[0]
  index: number
  isVisible: boolean 
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isVisible) return
    const target = parseInt(card.value.replace(/[^0-9]/g, "")) || 78
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, card.value])

  return (
    <div
      className={`group relative glass-card rounded-2xl p-6 transition-all duration-700 hover:shadow-xl hover:scale-[1.02] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      {/* Gradient hover effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-xl bg-gradient-to-br from-navy to-slate-700 shadow-lg">
            <card.icon className="w-5 h-5 text-white" />
          </div>
          <span className={`inline-flex items-center gap-1 text-sm font-semibold ${
            card.trend === 'up' ? 'text-emerald-600' : 'text-amber-600'
          }`}>
            {card.change}
            <ArrowUpRight className={`w-4 h-4 ${card.trend === 'down' ? 'rotate-90' : ''}`} />
          </span>
        </div>
        
        <p className="text-sm text-muted-foreground mb-1">{card.title}</p>
        <p className="text-2xl font-bold text-navy font-serif">
          {card.value.includes("Rp") ? `Rp ${count}M` : `${count}%`}
        </p>
      </div>
    </div>
  )
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) {
  if (!active || !payload) return null
  return (
    <div className="glass-card rounded-lg p-3 shadow-lg border border-border">
      <p className="text-sm font-semibold text-navy mb-1">{label}</p>
      {payload.map((item, index) => (
        <p key={index} className="text-sm text-muted-foreground">
          {item.name === 'income' ? 'Grant In' : 'Spent'}: Rp {item.value}M
        </p>
      ))}
    </div>
  )
}

export function DashboardDemoSection() {
  const [activeView, setActiveView] = useState<'cashflow' | 'allocation'>('cashflow')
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
    <section ref={sectionRef} className="py-20 lg:py-28 bg-background overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <span className="inline-block text-sm font-semibold text-gold uppercase tracking-wider mb-3">
            Interactive Demo
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl font-serif text-balance">
            Startup Performance Dashboard
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the power of real-time monitoring. This is a preview of what we build for our clients.
          </p>
        </div>

        {/* Dashboard Container with 3D perspective */}
        <div 
          className={`relative perspective-1000 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
          }`}
        >
          <div className="relative glass-card rounded-3xl p-6 md:p-8 shadow-2xl overflow-hidden preserve-3d hover:shadow-3xl transition-shadow duration-500">
            {/* Demo badge */}
            <div className="absolute top-4 right-4 z-10">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 text-gold text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                Demo Mode
              </span>
            </div>

            {/* Dashboard header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h3 className="text-xl font-bold text-navy">Financial Overview</h3>
                <p className="text-sm text-muted-foreground">Real-time startup metrics</p>
              </div>

              {/* View toggle */}
              <div className="inline-flex rounded-xl bg-secondary p-1">
                <button
                  type="button"
                  onClick={() => setActiveView('cashflow')}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                    activeView === 'cashflow'
                      ? 'bg-white text-navy shadow-sm'
                      : 'text-muted-foreground hover:text-navy'
                  }`}
                >
                  Cashflow Analysis
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView('allocation')}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                    activeView === 'allocation'
                      ? 'bg-white text-navy shadow-sm'
                      : 'text-muted-foreground hover:text-navy'
                  }`}
                >
                  Budget Allocation
                </button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {kpiCards.map((card, index) => (
                <KPICard key={card.title} card={card} index={index} isVisible={isVisible} />
              ))}
            </div>

            {/* Chart Area */}
            <div className="relative bg-secondary/50 rounded-2xl p-6 min-h-[350px]">
              {activeView === 'cashflow' ? (
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyData}>
                      <defs>
                        <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#d97706" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#d97706" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="spentGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0f172a" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#0f172a" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                      <YAxis stroke="#64748b" fontSize={12} tickFormatter={(value) => `${value}M`} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="income"
                        stroke="#d97706"
                        strokeWidth={2}
                        fill="url(#incomeGradient)"
                        name="income"
                      />
                      <Area
                        type="monotone"
                        dataKey="spent"
                        stroke="#0f172a"
                        strokeWidth={2}
                        fill="url(#spentGradient)"
                        name="spent"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-[300px] flex items-center justify-center">
                  <div className="flex flex-col lg:flex-row items-center gap-8 w-full">
                    <div className="w-full lg:w-1/2 h-[250px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={4}
                            dataKey="value"
                          >
                            {categoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap lg:flex-col gap-4">
                      {categoryData.map((item) => (
                        <div key={item.name} className="flex items-center gap-3">
                          <div 
                            className="w-4 h-4 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-sm text-muted-foreground">
                            {item.name}: <span className="font-semibold text-navy">{item.value}%</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* CTA Banner */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-navy to-slate-800 text-white relative overflow-hidden group">
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/10 to-gold/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              
              <div className="relative flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-white/10">
                    <BarChart3 className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-lg">Want a Dashboard Like This?</p>
                    <p className="text-white/70 text-sm">Custom-built for your startup's unique metrics</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/6285781222223?text=Hello%20RAC,%20I%20want%20a%20custom%20dashboard%20for%20my%20startup"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold text-white font-semibold hover:bg-amber-600 transition-colors"
                >
                  Contact RAC
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
