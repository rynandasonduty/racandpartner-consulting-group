'use client'
 
import { useEffect } from 'react'
import { AlertTriangle } from 'lucide-react'
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])
 
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-8 h-8 text-red-600" />
        </div>
        <h2 className="text-2xl font-serif font-bold text-navy">Something went wrong!</h2>
        <p className="text-muted-foreground text-sm">
          We apologize for the inconvenience. Our team has been notified.
        </p>
        <button
          onClick={() => reset()}
          className="px-6 py-3 bg-navy text-white rounded-lg hover:bg-navy/90 transition-all"
        >
          Try again
        </button>
      </div>
    </div>
  )
}