import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Compass } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center text-center">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="relative mx-auto h-40 w-40 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 p-8">
            <div className="absolute inset-0 flex items-center justify-center">
              <Compass className="h-20 w-20 text-primary animate-pulse" />
            </div>
            <div className="absolute inset-0 rounded-full bg-background/50 backdrop-blur-sm" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">404</h1>
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">Destination Not Found</h2>
          <p className="mx-auto max-w-[42rem] text-muted-foreground sm:text-xl">
            It seems you&apos;ve ventured off the map. Let&apos;s get you back on track.
          </p>
        </div>
        <Button asChild size="lg" className="animate-pulse">
          <Link href="/">Return to Home</Link>
        </Button>
      </div>
    </div>
  )
}
