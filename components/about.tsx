"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { content } from "@/content"
import { ArrowRight, CheckCircle } from "lucide-react"

export default function About() {
  const { about } = content

  return (
    <section id="about" className="py-20">
      <div className="container">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square overflow-hidden rounded-lg">
              <Image
                src={about.image || "/placeholder.svg"}
                alt="About Chris Travel and Tours"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-multiply" />
            </div>
            <div className="absolute -bottom-6 -right-6 h-40 w-40 rounded-full bg-primary/10 blur-3xl -z-10" />
            <div className="absolute -top-6 -left-6 h-40 w-40 rounded-full bg-secondary/10 blur-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{about.title}</h2>
              <p className="mt-4 text-muted-foreground">{about.description}</p>
            </div>

            <ul className="space-y-3">
              {about.features.map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start"
                >
                  <CheckCircle className="mr-2 h-5 w-5 shrink-0 text-primary" />
                  <span>{feature}</span>
                </motion.li>
              ))}
            </ul>

            <div className="flex flex-col space-y-3 sm:flex-row sm:space-x-3 sm:space-y-0">
              <Button size="lg">
                Travel with Us! <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg">
                LEARN MORE
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

