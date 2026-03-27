"use client"

import { useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AlertTriangle } from "lucide-react"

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
    <div className="flex min-h-[80vh] flex-col items-center justify-center text-center">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="relative mx-auto h-40 w-40 rounded-full bg-gradient-to-br from-destructive/20 to-destructive/40 p-8">
            <div className="absolute inset-0 flex items-center justify-center">
              <AlertTriangle className="h-20 w-20 text-destructive animate-pulse" />
            </div>
            <div className="absolute inset-0 rounded-full bg-background/50 backdrop-blur-sm" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">Oops!</h1>
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">Something went wrong</h2>
          <p className="mx-auto max-w-[42rem] text-muted-foreground sm:text-xl">
            We&apos;ve encountered a turbulence in our journey. Let&apos;s try again.
          </p>
        </div>
        <div className="flex flex-col space-y-2 sm:flex-row sm:space-x-2 sm:space-y-0">
          <Button onClick={reset} size="lg">
            Try Again
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/">Return to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
