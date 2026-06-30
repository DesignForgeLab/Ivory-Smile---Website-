"use client"

import * as React from "react"
import Image from "next/image"
import { HERO_SECTION } from "@/constants/home"
import { buttonVariants } from "@/lib/button-variants"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import Link from "next/link"
import { GeometricBackground } from "@/components/ui/geometric-background"
import { Star, ShieldCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { CircularGallery } from "@/components/ui/circular-gallery"

const HERO_SERVICE_CARDS = [
  { label: "Teeth Whitening", emoji: "✨" },
  { label: "Porcelain Veneers", emoji: "💎" },
  { label: "Dental Implants", emoji: "🦷" },
  { label: "Orthodontics", emoji: "😁" },
  { label: "Emergency Care", emoji: "🚨" },
  { label: "Cosmetic Dentistry", emoji: "🌟" },
].map((s, i) => ({
  id: i,
  content: (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 rounded-2xl bg-white/70 backdrop-blur-sm border border-border/30 shadow-soft hover:shadow-md hover:bg-white transition-all duration-300">
      <span className="text-3xl">{s.emoji}</span>
      <span className="text-sm font-semibold text-foreground/80 text-center px-2">{s.label}</span>
    </div>
  ),
}))


export function HeroSection() {
  const containerRef = React.useRef<HTMLDivElement>(null)
  
  // Scroll Parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const imageZoom = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 120])
  const opacityParallax = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  // Mouse Parallax
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 })
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    const x = (clientX / innerWidth) - 0.5
    const y = (clientY / innerHeight) - 0.5
    setMousePosition({ x, y })
  }

  React.useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove as any)
    return () => window.removeEventListener("mousemove", handleMouseMove as any)
  }, [])

  // Smooth mouse movement with spring
  const springConfig = { stiffness: 50, damping: 20 }
  
  // Different parallax speeds for different layers
  const mouseXLayer1 = useSpring(mousePosition.x * 20, springConfig)
  const mouseYLayer1 = useSpring(mousePosition.y * 20, springConfig)
  
  const mouseXLayer2 = useSpring(mousePosition.x * -40, springConfig)
  const mouseYLayer2 = useSpring(mousePosition.y * -40, springConfig)
  
  const mouseXLayer3 = useSpring(mousePosition.x * 80, springConfig)
  const mouseYLayer3 = useSpring(mousePosition.y * 80, springConfig)

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[95vh] md:min-h-[900px] flex items-center overflow-hidden bg-background"
    >
      <GeometricBackground />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        {/* Left Column: Text & CTA */}
        <motion.div 
          style={{ y: yParallax, opacity: opacityParallax }}
          className="flex flex-col items-start gap-8 z-20 pt-32 lg:pt-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            style={{ x: mouseXLayer1, y: mouseYLayer1 }}
          >
            <Badge variant="glass" className="mb-2 px-4 py-1.5 text-sm">
              <ShieldCheck className="w-4 h-4 mr-2 text-primary" />
              Award-Winning Clinic
            </Badge>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            style={{ x: mouseXLayer1, y: mouseYLayer1 }}
            className="text-6xl md:text-7xl lg:text-8xl font-heading text-foreground font-semibold leading-[1.05] whitespace-pre-line tracking-tight"
          >
            {HERO_SECTION.title}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            style={{ x: mouseXLayer2, y: mouseYLayer2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-[500px] leading-relaxed font-sans"
          >
            {HERO_SECTION.subtitle}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            style={{ x: mouseXLayer1, y: mouseYLayer1 }}
            className="mt-2 flex flex-wrap gap-4"
          >
            <Link href={HERO_SECTION.ctaLink} className={cn(buttonVariants({ size: "lg" }), "rounded-full px-8 h-14 text-base shadow-[0_8px_30px_rgb(0,0,0,0.12)]")}>
              {HERO_SECTION.ctaText}
            </Link>
            <Link href="#services" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-8 h-14 text-base bg-white/50 backdrop-blur-md border-border/50")}>
              Our Services
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Column: Image & Floating Cards */}
        <motion.div 
          className="relative h-[500px] md:h-[700px] w-full mt-12 lg:mt-0 z-10"
        >
          {/* Main Hero Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, filter: "blur(20px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            style={{ scale: imageZoom, x: mouseXLayer2, y: mouseYLayer2 }}
            className="relative w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent z-10" />
            <Image
              src="/Gemini_Generated_Image_umc6jjumc6jjumc6.png"
              alt="Premium dental experience"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* Floating Card 1: Rating */}
          <motion.div
            initial={{ opacity: 0, x: 50, y: 50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
            style={{ x: mouseXLayer3, y: mouseYLayer3 }}
            className="absolute -bottom-6 -left-6 md:bottom-12 md:-left-12 z-20"
          >
            <div className="glass px-6 py-4 rounded-2xl flex items-center gap-4 shadow-[0_20px_40px_rgb(0,0,0,0.1)] border border-white/40">
              <div className="flex -space-x-2">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-muted/50 overflow-hidden">
                    <Image src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Patient" width={40} height={40} />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-[#F59E0B]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <div className="text-sm font-semibold mt-0.5 text-foreground">5.0 (2k+ Reviews)</div>
              </div>
            </div>
          </motion.div>

          {/* Floating Card 2: Satisfaction */}
          <motion.div
            initial={{ opacity: 0, x: -50, y: -50 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1 }}
            style={{ x: mouseXLayer1, y: mouseYLayer1 }}
            className="absolute top-12 -right-4 md:top-24 md:-right-12 z-20"
          >
            <div className="glass px-5 py-4 rounded-2xl flex flex-col items-center shadow-[0_20px_40px_rgb(0,0,0,0.1)] border border-white/40">
              <div className="text-3xl font-heading font-bold text-primary">100%</div>
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-1">Satisfaction</div>
            </div>
          </motion.div>

        </motion.div>
        
      </div>

      {/* Circular Gallery Strip — Dental Service Cards */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
        className="w-full mt-4"
      >
        <CircularGallery
          items={HERO_SERVICE_CARDS}
          radius={200}
          cardWidth={220}
          cardHeight={110}
          autoRotateSpeed={0.25}
          direction="vertical"
          className="w-full"
        />
      </motion.div>
    </section>
  )
}
