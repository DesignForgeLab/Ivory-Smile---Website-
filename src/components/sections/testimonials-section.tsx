"use client"

import * as React from "react"
import { TESTIMONIALS_SECTION } from "@/constants/home"
import { Badge } from "@/components/ui/badge"
import { SectionHeading } from "@/components/shared/section-heading"
import { CircularGallery } from "@/components/ui/circular-gallery"
import { Star, Quote } from "lucide-react"
import { motion } from "framer-motion"

function TestimonialCard({ name, rating, text }: { name: string; rating: number; text: string }) {
  return (
    <div className="w-full h-full p-8 flex flex-col justify-between rounded-[2rem] bg-white border border-border/40 shadow-soft transition-all duration-500">
      <div className="flex flex-col gap-6">
        <Quote className="w-8 h-8 text-primary/30 fill-primary/10" />
        <p className="text-base md:text-lg text-foreground/80 leading-relaxed font-sans italic">
          &quot;{text}&quot;
        </p>
      </div>
      <div className="mt-8 flex flex-col gap-3 border-t border-border/30 pt-6">
        <div className="flex gap-1">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-[#F59E0B] fill-current" />
          ))}
        </div>
        <p className="font-heading font-semibold text-foreground text-lg">{name}</p>
        <p className="text-xs uppercase tracking-widest text-primary font-bold">Verified Patient</p>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  const galleryItems = [
    ...TESTIMONIALS_SECTION.reviews,
    {
      name: "Emily Johnson",
      rating: 5,
      text: "The most comfortable dental experience I have ever had. They took time to understand my needs and the results exceeded all my expectations.",
    },
    {
      name: "David Chen",
      rating: 5,
      text: "I flew from another city just to get my veneers done here. Worth every mile. Truly premium craftsmanship.",
    },
    {
      name: "Maria Garcia",
      rating: 5,
      text: "The state-of-the-art equipment combined with Dr. Mastic's gentle touch made my treatment completely painless. Outstanding!",
    },
  ].map((r, i) => ({
    id: i,
    content: (
      <TestimonialCard name={r.name} rating={r.rating} text={r.text} />
    ),
  }))

  return (
    <section className="py-24 bg-gradient-to-b from-muted/10 to-background overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Badge variant="outline" className="mb-6">{TESTIMONIALS_SECTION.badge}</Badge>
            <SectionHeading title={TESTIMONIALS_SECTION.title} align="center" />
            <p className="text-muted-foreground mt-4 text-base font-sans max-w-xl mx-auto">
              Drag to explore. Every story is a smile we helped create.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <CircularGallery
            items={galleryItems}
            radius={500}
            cardWidth={340}
            cardHeight={400}
            autoRotateSpeed={0.15}
            className="w-full"
          />
        </motion.div>

        <p className="text-center text-xs text-muted-foreground/60 mt-6 font-sans tracking-wide">
          ← Drag to rotate →
        </p>
      </div>
    </section>
  )
}
