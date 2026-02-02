"use client"

import { useState, useEffect, useRef } from "react"
import { Linkedin, Mail, Award, Briefcase, Users, ExternalLink } from "lucide-react"
import { User } from "lucide-react"

interface TeamMember {
  id: number
  name: string
  position: string
  description: string
  experience: string[]
  achievements: string[]
  social: {
    linkedin?: string
    email: string
  }
  imageUrl?: string
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Muhammad Rafi' Aqila",
    position: "Chief Executive Officer",
    description: "A results oriented student with proven experience in IT Project Management, risk assessment, and digital transformation across academic, consulting, and enterprise environments. Skilled in leading cross-functional teams, executing and evaluating technology projects, and implementing IT governance frameworks such as ISO 27001 and ISO 31000. Strong analytical thinking, excellent communication, and a proactive approach to problem solving.",
    experience: [
      "Project leader in 180 DC ITS that lead 5+ project analyst and 2+ projects",
      "Agile project management teaching assistant and grader",
      "Manager of Bayucaraka mechanical fixed wings division",
      "Assessor of Business Case Competition in Information Systems department",
      "Chief Financial Officer in Poppins"
    ],
    achievements: [
      "Develop integration of methods and worksheets for digital government in ministry",
      "Develop service management integration for digital government in ministry"
    ],
    social: {
      linkedin: "https://www.linkedin.com/in/muhammadrafiaqila/",
      email: "rudi@racpartners.com"
    }
  },
  {
    id: 2,
    name: "Yohana Magdalena",
    position: "Chief Operating Officer",
    description: "Operational excellence expert driving streamlined processes and digital transformation. 15+ years building scalable systems for high-growth organizations.",
    experience: [
      "Ex-Operations Director at Fortune 500 Company",
      "Implemented ERP systems across 200+ locations",
      "Certified Lean Six Sigma Master"
    ],
    achievements: [
      "Reduced operational costs by 40% average for clients",
      "Digital Transformation Award 2022",
      "Speaker at international operations conferences"
    ],
    social: {
      linkedin: "https://linkedin.com",
      email: "anastasia@racpartners.com"
    }
  },
  {
    id: 3,
    name: "Andiar Rinanda Agastya",
    position: "Chief Technology Officer",
    description: "Final-year Information Systems student at ITS with professional experience as a Software Engineer and System Analyst at PT PLN Icon Plus. Combines strong technical proficiency in Web Development and AI with entrepreneurial leadership as a Founder (CEO & CTO) of funded startups. An Alibaba Cloud Certified Developer and Hiroshima University Scholarship Awardee, with a history of winning national competitions and securing research grants. Passionate about integrating cutting-edge technology with business efficiency.",
    experience: [
      "Former Compliance Officer at Central Bank",
      "Managed regulatory audits for financial institutions",
      "Expert in anti-corruption and AML frameworks"
    ],
    achievements: [
      "Zero compliance violations across 200+ client audits",
      "Developed proprietary compliance framework",
      "Certified Internal Auditor with 18 years experience"
    ],
    social: {
      linkedin: "https://linkedin.com",
      email: "rizki@racpartners.com"
    }
  },
  {
    id: 4,
    name: "Firas Danendra",
    position: "Chief Finance Officer",
    description: "Digital innovation leader transforming audit practices through cutting-edge technology. Drives AI and automation initiatives for next-gen compliance.",
    experience: [
      "Built tech teams at 3 unicorn startups",
      "10+ years in fintech and compliance technology",
      "AWS Solutions Architect certified"
    ],
    achievements: [
      "Launched proprietary audit automation platform",
      "40% faster compliance processes than industry standard",
      "Tech 30 Under 40 Award 2022"
    ],
    social: {
      linkedin: "https://linkedin.com",
      email: "sarah@racpartners.com"
    }
  },
  {
    id: 5,
    name: "Crystal",
    position: "Chief Marketing Officer",
    description: "Client relations expert ensuring exceptional service delivery and long-term partnerships. Focuses on understanding unique needs of student startups.",
    experience: [
      "Built client success teams from scratch",
      "Managed relationships with 500+ enterprise clients",
      "Customer satisfaction rating consistently above 95%"
    ],
    achievements: [
      "Highest client retention rate in industry",
      "Client Champion Award 2023",
      "Expert facilitator in stakeholder management"
    ],
    social: {
      linkedin: "https://linkedin.com",
      email: "budi@racpartners.com"
    }
  },
]

interface TeamCardProps {
  member: TeamMember
  isExpanded: boolean
  onExpand: () => void
  index: number
}

function TeamCard({ member, isExpanded, onExpand, index }: TeamCardProps) {
  const [isVisible, setIsVisible] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div
        onClick={onExpand}
        className={`group relative h-full rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover-lift ${
          isExpanded ? 'md:col-span-2 lg:col-span-2' : ''
        }`}
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100" />
        
        {/* Accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold/50 to-transparent" />

        {/* Glass border effect */}
        <div className="absolute inset-0 border border-white/20 rounded-2xl group-hover:border-gold/30 transition-colors" />

        {/* Content */}
        <div className="relative p-8">
          {/* Avatar diganti Icon */}
          <div className="mb-6 relative w-fit">
            <div className="absolute inset-0 bg-gold/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-300 flex items-center justify-center text-navy group-hover:border-gold transition-colors">
              <User className="w-8 h-8 text-navy/70 group-hover:text-gold transition-colors" />
            </div>
          </div>

          {/* Name and position */}
          <h3 className="text-xl font-bold text-navy mb-2 group-hover:text-gold transition-colors">
            {member.name}
          </h3>
          <p className="text-sm font-semibold text-gold mb-4">
            {member.position}
          </p>

          {/* Description */}
          <p className="text-sm text-muted-foreground mb-6 line-clamp-3">
            {member.description}
          </p>

          {/* Stats before expansion */}
          {!isExpanded && (
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-2 text-xs">
                <Briefcase className="w-4 h-4 text-gold" />
                <span className="text-muted-foreground">{member.experience.length} roles</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Award className="w-4 h-4 text-gold" />
                <span className="text-muted-foreground">{member.achievements.length} awards</span>
              </div>
            </div>
          )}

          {/* Expanded content */}
          {isExpanded && (
            <div className="space-y-6 mb-6 animate-fade-in">
              {/* Experience */}
              <div>
                <h4 className="text-sm font-semibold text-navy mb-3 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-gold" />
                  Experience
                </h4>
                <ul className="space-y-2">
                  {member.experience.map((exp, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-gold mt-0.5">•</span>
                      <span>{exp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="text-sm font-semibold text-navy mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-gold" />
                  Achievements
                </h4>
                <ul className="space-y-2">
                  {member.achievements.map((achievement, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex gap-2">
                      <span className="text-gold mt-0.5">★</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Social and action */}
          <div className="flex items-center gap-3 pt-6 border-t border-slate-200">
            <a
              href={`mailto:${member.social.email}`}
              className="p-2 rounded-lg bg-slate-100 text-navy hover:bg-gold hover:text-white transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            {member.social.linkedin && (
              <a
                href={member.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-100 text-navy hover:bg-gold hover:text-white transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            )}
            <button
              onClick={onExpand}
              className="ml-auto flex items-center gap-2 text-sm font-semibold text-gold hover:text-navy transition-colors group"
            >
              {isExpanded ? 'Show less' : 'Learn more'}
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function LeadershipTeam() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  return (
    <section id="team" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
      
      {/* Decorative elements */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-navy/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-navy mb-6">
            Leadership Excellence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A diverse team of industry veterans committed to delivering exceptional results and transforming how 
            student startups approach governance and compliance.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <TeamCard
              key={member.id}
              member={member}
              isExpanded={expandedId === member.id}
              onExpand={() => setExpandedId(expandedId === member.id ? null : member.id)}
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="inline-block p-8 rounded-2xl glass-gold">
            <h3 className="text-2xl font-bold text-navy mb-4">
              Ready to Transform Your Startup?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-lg">
              Connect with our leadership team to discuss how we can help you build a strong governance foundation.
            </p>
            <a
              href="https://wa.me/628578122223?text=I'd%20like%20to%20discuss%20governance%20solutions%20for%20my%20startup"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-gold text-white font-semibold hover:bg-gold/90 transition-all hover:shadow-lg"
            >
              Book Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
