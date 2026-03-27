"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { content } from "@/content"
import { cn } from "@/lib/utils"

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const { hero } = content

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex === hero.backgroundImages.length - 1 ? 0 : prevIndex + 1))
    }, 5000)
    return () => clearInterval(interval)
  }, [hero.backgroundImages.length])

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Images with Crossfade */}
      <div className="absolute inset-0">
        {hero.backgroundImages.map((image, index) => (
          <div
            key={index}
            className={cn(
              "absolute inset-0 transition-opacity duration-1000",
              index === currentImageIndex ? "opacity-100" : "opacity-0",
            )}
          >
            <Image src={image || "/placeholder.svg"} alt="Travel destination" fill priority className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-background/40" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="container relative z-10 flex h-full flex-col items-start justify-center">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-2xl space-y-6">
          <motion.h1
            variants={item}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            {hero.title}
          </motion.h1>
          <motion.p variants={item} className="text-lg text-muted-foreground sm:text-xl">
            {hero.description}
          </motion.p>
          <motion.div variants={item}>
            <Button size="lg" className="mr-4">
              {hero.primaryCta}
            </Button>
            <Button variant="outline" size="lg">
              {hero.secondaryCta}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

