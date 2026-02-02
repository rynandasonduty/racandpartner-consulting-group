"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react" // Hapus Moon, Sun
import Link from "next/link"

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" }, // Ubah ke absolute path
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/portfolio" }, // Menu Baru
  { label: "Leadership", href: "/leadership" },
  { label: "Blog", href: "/blog" }, // Menu Baru
  { label: "Join Us", href: "/join-us" }, // Menu Baru
  { label: "Contact", href: "/#contact" },
]

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Efek untuk navbar background saat scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
    }`}>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold font-serif text-navy">
              RA Consulting & Partners
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-gold hover:font-semibold"
              >
                {link.label}
              </Link>
            ))}
            
            <a
              href="https://wa.me/6285781222223?text=Hello%20RAC,%20I%20would%20like%20to%20schedule%20a%20consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-gold/90 hover:shadow-md hover:-translate-y-0.5"
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-lg p-2 text-navy hover:bg-slate-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-100 bg-white absolute left-0 right-0 px-4 shadow-lg">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 transition-colors hover:text-navy"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://wa.me/6285781222223?text=Hello%20RAC,%20I%20would%20like%20to%20schedule%20a%20consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-gold px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-gold/90"
              >
                Book Consultation
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}