import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="relative w-24 h-24 mx-auto">
           <div className="absolute inset-0 bg-gold/20 rounded-full blur-xl animate-pulse" />
           <div className="relative flex items-center justify-center w-full h-full bg-white rounded-full border-2 border-slate-100 shadow-sm text-4xl font-bold text-navy">
             404
           </div>
        </div>
        <h1 className="text-3xl font-serif font-bold text-navy">Page Not Found</h1>
        <p className="text-muted-foreground">
          Oops! The page you are looking for seems to have wandered off our radar.
        </p>
        <Link 
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white rounded-lg hover:bg-navy/90 transition-all hover:shadow-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  )
}