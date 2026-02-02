import React from "react"
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ScrollProgress } from "@/components/scroll-progress" 
import { WhatsAppFloat } from "@/components/whatsapp-float"
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: 'RA Consulting & Partners | Excellence in Execution',
  themeColor: '#0F172A',
  description: 'Strategic partner for student startups in administrative governance, audit compliance, and digital acceleration.',
  icons: {
    icon: '/icon.jpeg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // Penambahan suppressHydrationWarning untuk mengatasi error hydration
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-white text-navy`}>
        <div className="bg-noise" /> {/* Texture Overlay */}
        <ScrollProgress /> {/* Pemanis 1 */}
        {children}
        <WhatsAppFloat />  {/* Pemanis 2 */}
        <Analytics />
      </body>
    </html>
  )
}