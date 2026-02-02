"use client"

import React from "react"

import { Linkedin, Instagram, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react"
import { useState } from "react"

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Mail, href: "mailto:racandpartners@gmail.com", label: "Email" },
]

const quickLinks = [
  { label: "Services", href: "#services" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
]

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-1 text-white/60 hover:text-gold transition-colors"
    >
      {children}
      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
    </a>
  )
}

export function Footer() {
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null)

  return (
    <footer id="contact" className="relative bg-navy text-white overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/5 rounded-full blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            {/* Logo with animation */}
            <div className="flex items-center gap-3 mb-6 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gold/30 rounded-lg blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-gold to-amber-600 transition-transform group-hover:scale-105">
                  <span className="text-white font-bold text-lg">R</span>
                </div>
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight">
                  RAC <span className="text-gold">&</span> Partners
                </span>
                <div className="text-xs text-white/40 uppercase tracking-widest">
                  Excellence in Execution
                </div>
              </div>
            </div>

            <p className="text-white/60 leading-relaxed max-w-md mb-8">
              Your strategic partner for administrative governance, audit compliance, 
              and digital acceleration. Empowering student startups to achieve sustainable growth.
            </p>

            {/* Social Links with hover effects */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="group relative"
                  aria-label={social.label}
                  onMouseEnter={() => setHoveredSocial(social.label)}
                  onMouseLeave={() => setHoveredSocial(null)}
                >
                  {/* Glow effect */}
                  <div className={`absolute inset-0 bg-gold/30 rounded-lg blur-md transition-opacity ${
                    hoveredSocial === social.label ? 'opacity-100' : 'opacity-0'
                  }`} />
                  
                  <div className={`relative flex items-center justify-center w-11 h-11 rounded-lg transition-all ${
                    hoveredSocial === social.label 
                      ? 'bg-gold text-white scale-110' 
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }`}>
                    <social.icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
              <span className="w-4 h-px bg-gold" />
              Quick Links
            </h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-6 flex items-center gap-2">
              <span className="w-4 h-px bg-gold" />
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href="mailto:racandpartners@gmail.com" 
                  className="flex items-start gap-3 text-white/60 hover:text-gold transition-colors group"
                >
                  <Mail className="h-5 w-5 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                  <span>racandpartners@gmail.com</span>
                </a>
              </li>
              <li>
                <a 
                  href="tel:+6285781222223" 
                  className="flex items-start gap-3 text-white/60 hover:text-gold transition-colors group"
                >
                  <Phone className="h-5 w-5 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
                  <span>+62 857-8122-2223</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>Sukolilo, Surabaya, Indonesia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/40">
              &copy; {new Date().getFullYear()} RAC & Partners. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-white/40">
              <a href="/privacy-page" className="hover:text-gold transition-colors">Privacy Policy</a>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <a href="/terms" className="hover:text-gold transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
