"use client"

import * as React from "react"
import Image from "next/image"
import { DOCTOR_SECTION } from "@/constants/home"
import { Badge } from "@/components/ui/badge"
import { SectionHeading } from "@/components/shared/section-heading"
import { motion, type Variants } from "framer-motion"
import { Award, BookOpen, Star, Stethoscope } from "lucide-react"

export function DoctorSection() {
  const containerRef = React.useRef<HTMLDivElement>(null)

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
  }

  return (
    <section ref={containerRef} className="relative py-32 bg-background overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 z-0 opacity-[0.02]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />
      
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* Left: Floating Portrait & Signature */}
        <div className="relative flex justify-center lg:justify-start h-full">
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-full max-w-[500px] aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl z-10 group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent z-10" />
            
            {/* The user should save their uploaded asset to public/doctor.png to replace this */}
            <Image
              src="/doctor.png" 
              alt={DOCTOR_SECTION.doctorName}
              fill
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            
            {/* Doctor Card elevating on hover */}
            <div className="absolute bottom-8 left-8 right-8 z-20">
               <div className="glass p-6 rounded-2xl transform transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] border border-white/20">
                  <h4 className="text-2xl font-heading font-bold text-white mb-1">{DOCTOR_SECTION.doctorName}</h4>
                  <p className="text-white/80 text-sm font-semibold uppercase tracking-wider">{DOCTOR_SECTION.doctorRole}</p>
               </div>
            </div>
          </motion.div>

          {/* Animated Signature */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute -bottom-8 -right-8 md:-right-16 z-20 pointer-events-none hidden md:block opacity-40 text-primary"
          >
            <svg width="250" height="120" viewBox="0 0 250 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <motion.path 
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2.5, ease: "easeInOut", delay: 0.8 }}
                d="M20 90 C 50 10, 80 10, 100 90 C 130 20, 150 40, 170 90 C 190 30, 210 30, 240 90" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
              />
            </svg>
          </motion.div>
        </div>

        {/* Right: Reveal Text & Details */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-start gap-12 lg:pl-8"
        >
          <motion.div variants={itemVariants}>
            <Badge variant="outline" className="mb-4 bg-background/50 backdrop-blur-sm">{DOCTOR_SECTION.badge}</Badge>
            <SectionHeading 
              title={DOCTOR_SECTION.title} 
              align="left"
            />
            <p className="text-xl text-muted-foreground leading-relaxed font-sans mt-6 max-w-lg">
              {DOCTOR_SECTION.description}
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-10 w-full border-t border-border/50 pt-10">
            
            {/* Education & Credentials */}
            <div className="space-y-5">
              <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-heading font-semibold text-foreground">Education</h4>
              </div>
              <ul className="space-y-4">
                <li className="text-muted-foreground flex items-center gap-3 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  DDS from Top University
                </li>
                <li className="text-muted-foreground flex items-center gap-3 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  Board Certified Cosmetic Dentist
                </li>
              </ul>
            </div>

            {/* Specializations */}
            <div className="space-y-5">
              <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <h4 className="text-xl font-heading font-semibold text-foreground">Specializations</h4>
              </div>
              <ul className="space-y-4">
                <li className="text-muted-foreground flex items-center gap-3 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  Porcelain Veneers
                </li>
                <li className="text-muted-foreground flex items-center gap-3 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
                  Full Mouth Rehabilitation
                </li>
              </ul>
            </div>

          </motion.div>

          {/* Trust Indicators */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-6">
            <div className="flex items-center gap-3 px-5 py-2.5 bg-muted/40 hover:bg-muted/60 transition-colors rounded-full border border-border/50">
              <Star className="w-4 h-4 text-[#F59E0B] fill-current" />
              <span className="text-sm font-semibold text-foreground/80">5.0 Patient Rating</span>
            </div>
            <div className="flex items-center gap-3 px-5 py-2.5 bg-muted/40 hover:bg-muted/60 transition-colors rounded-full border border-border/50">
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground/80">Top Dentist 2023</span>
            </div>
          </motion.div>
          
        </motion.div>

      </div>
    </section>
  )
}
